import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile type as required by instructions
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  type Service = {
    id : Nat;
    name : Text;
    isAvailable : Bool;
  };

  type Inquiry = {
    id : Nat;
    serviceId : Nat;
    serviceName : Text;
    visitorName : Text;
    message : Text;
    contact : Text;
    timestamp : Int;
  };

  let services = Map.empty<Nat, Service>();
  let inquiries = Map.empty<Nat, Inquiry>();
  var nextServiceId = 0;
  var nextInquiryId = 0;
  var isInitialized = false;

  // Initialize services
  public shared ({ caller }) func initialize() : async () {
    if (not isInitialized) {
      // Seed services
      let initialServices : [Text] = [
        "Video Editing",
        "Thumbnail Design",
        "Graphic Design",
        "Web Development",
        "App Building",
        "Logo Design",
        "Social Media Management",
        "Content Writing",
        "SEO Optimization",
        "Motion Graphics",
        "Photo Editing",
        "Brand Identity Design",
      ];
      for (serviceName in initialServices.values()) {
        let service : Service = {
          id = nextServiceId;
          name = serviceName;
          isAvailable = true;
        };
        services.add(nextServiceId, service);
        nextServiceId += 1;
      };
      isInitialized := true;
    };
  };

  // Legacy admin login function - kept for compatibility but not used for authorization
  public query ({ caller }) func adminLogin(password : Text) : async Bool {
    // This is purely for frontend display purposes
    // Actual authorization is done via AccessControl
    password == "aandagroup2024";
  };

  // Public function - no authorization needed (guests can access)
  public query ({ caller }) func getServices() : async [Service] {
    services.values().toArray();
  };

  // Public function - no authorization needed (guests can submit inquiries)
  public shared ({ caller }) func submitInquiry(
    serviceId : Nat,
    serviceName : Text,
    visitorName : Text,
    message : Text,
    contact : Text
  ) : async Bool {
    let inquiry : Inquiry = {
      id = nextInquiryId;
      serviceId;
      serviceName;
      visitorName;
      message;
      contact;
      timestamp = Time.now();
    };
    inquiries.add(nextInquiryId, inquiry);
    nextInquiryId += 1;
    true;
  };

  // Admin-only function
  public shared ({ caller }) func toggleServiceAvailability(
    serviceId : Nat,
    password : Text
  ) : async Bool {
    // Check if caller is admin using AccessControl
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };

    switch (services.get(serviceId)) {
      case (?service) {
        let updatedService : Service = {
          id = service.id;
          name = service.name;
          isAvailable = not service.isAvailable;
        };
        services.add(serviceId, updatedService);
        true;
      };
      case (null) {
        Runtime.trap("Service not found");
      };
    };
  };

  // Admin-only function
  public query ({ caller }) func getInquiries(password : Text) : async [Inquiry] {
    // Check if caller is admin using AccessControl
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    inquiries.values().toArray();
  };

  // User profile functions as required by instructions

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};

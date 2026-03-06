import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import {
  BarChart2,
  BriefcaseBusiness,
  Camera,
  CheckSquare,
  ChevronRight,
  Code2,
  ExternalLink,
  FileText,
  Film,
  HeadphonesIcon,
  ImageIcon,
  Instagram,
  Layers,
  LayoutDashboard,
  Linkedin,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  MessageSquare,
  Palette,
  PenTool,
  Phone,
  Settings,
  Share2,
  ShieldCheck,
  ShieldOff,
  Smartphone,
  Sparkles,
  Star,
  Twitter,
  Upload,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  Video,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import type { backendInterface } from "./backend";
import { useActor } from "./hooks/useActor";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Service {
  id: bigint;
  name: string;
  isAvailable: boolean;
}

// ─── localStorage Types ───────────────────────────────────────────────────────
interface AAGUser {
  userCode: string;
  name: string;
  isBlocked: boolean;
  registeredAt: number;
}

interface AAGOfficer {
  userCode: string;
  name: string;
  permissions: string[];
  promotedAt: number;
}

interface AAGInquiryLocal {
  id: string;
  serviceId: string;
  serviceName: string;
  visitorName: string;
  message: string;
  contact: string;
  userCode: string;
  submittedAt: number;
}

// ─── localStorage helpers ─────────────────────────────────────────────────────
const KEYS = {
  USER_CODE: "aag_user_code",
  USER_NAME: "aag_user_name",
  USERS: "aag_users",
  OFFICERS: "aag_officers",
  INQUIRIES_LOCAL: "aag_inquiries_local",
};

function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function lsSet<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

function generateUserCode(): string {
  return Math.floor(1000000 + Math.random() * 9000000).toString();
}

// ─── Actor Context ────────────────────────────────────────────────────────────
const ActorContext = createContext<backendInterface | null>(null);
function useBackend() {
  return useContext(ActorContext);
}

// ─── Static data ──────────────────────────────────────────────────────────────
const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "Video Editing": <Video className="w-7 h-7" />,
  "Thumbnail Design": <ImageIcon className="w-7 h-7" />,
  "Graphic Design": <Palette className="w-7 h-7" />,
  "Web Development": <Code2 className="w-7 h-7" />,
  "App Building": <Smartphone className="w-7 h-7" />,
  "Logo Design": <PenTool className="w-7 h-7" />,
  "Social Media Management": <Share2 className="w-7 h-7" />,
  "Content Writing": <FileText className="w-7 h-7" />,
  "SEO Optimization": <BarChart2 className="w-7 h-7" />,
  "Motion Graphics": <Film className="w-7 h-7" />,
  "Photo Editing": <Camera className="w-7 h-7" />,
  "Brand Identity Design": <Layers className="w-7 h-7" />,
};

const SERVICE_REVIEWS: Record<
  string,
  { name: string; rating: number; text: string }[]
> = {
  "Video Editing": [
    {
      name: "Rahul K.",
      rating: 5,
      text: "Stunning edit! Pacing and transitions were perfect for our brand.",
    },
    {
      name: "Priya S.",
      rating: 5,
      text: "Delivered ahead of schedule with top-notch quality. Highly recommend!",
    },
  ],
  "Thumbnail Design": [
    {
      name: "Neha R.",
      rating: 5,
      text: "My YouTube CTR doubled after using their thumbnails. Pure magic!",
    },
    {
      name: "Suresh M.",
      rating: 5,
      text: "Eye-catching designs that really stand out in search results.",
    },
  ],
  "Graphic Design": [
    {
      name: "Vikram P.",
      rating: 5,
      text: "Poster designs for our event were absolutely stunning. Everyone loved them!",
    },
    {
      name: "Divya N.",
      rating: 5,
      text: "Professional, creative, and fast. Exceeded all expectations.",
    },
  ],
  "Web Development": [
    {
      name: "Arjun S.",
      rating: 5,
      text: "Built a blazing-fast website that increased our conversions by 40%!",
    },
    {
      name: "Pooja T.",
      rating: 5,
      text: "Responsive team and a polished product delivered on time.",
    },
  ],
  "App Building": [
    {
      name: "Meera K.",
      rating: 5,
      text: "Our app launched successfully on both iOS and Android. Flawless!",
    },
    {
      name: "Sanjay P.",
      rating: 4,
      text: "Great communication throughout. The app works perfectly.",
    },
  ],
  "Logo Design": [
    {
      name: "Rohan M.",
      rating: 5,
      text: "Our new logo perfectly captures our brand identity. Love it!",
    },
    {
      name: "Sneha C.",
      rating: 5,
      text: "Delivered 5 unique concepts — the final result was beyond expectations.",
    },
  ],
  "Social Media Management": [
    {
      name: "Tanvi S.",
      rating: 5,
      text: "Followers grew 300% in just 3 months! Incredible strategy.",
    },
    {
      name: "Nikhil B.",
      rating: 5,
      text: "Consistent, high-quality content that drives real engagement.",
    },
  ],
  "Content Writing": [
    {
      name: "Kavya L.",
      rating: 5,
      text: "Beautifully crafted articles that rank on Google and engage readers.",
    },
    {
      name: "Pranav D.",
      rating: 5,
      text: "Content perfectly captures our brand voice. Professional.",
    },
  ],
  "SEO Optimization": [
    {
      name: "Mohan R.",
      rating: 5,
      text: "We hit page 1 for 15+ keywords within 4 months. Exceptional!",
    },
    {
      name: "Deepa K.",
      rating: 5,
      text: "Organic traffic increased by 200%. The ROI has been phenomenal.",
    },
  ],
  "Motion Graphics": [
    {
      name: "Riya S.",
      rating: 5,
      text: "Our product explainer video went viral! The animations were stunning.",
    },
    {
      name: "Aditya M.",
      rating: 5,
      text: "Cinematic quality that elevated our brand presentation.",
    },
  ],
  "Photo Editing": [
    {
      name: "Sunita G.",
      rating: 5,
      text: "Our product photos look magazine-worthy. Sales went up!",
    },
    {
      name: "Varun N.",
      rating: 4,
      text: "Clean, natural edits that make our real estate photos shine.",
    },
  ],
  "Brand Identity Design": [
    {
      name: "Gaurav T.",
      rating: 5,
      text: "A complete brand transformation. Every touchpoint now tells our story.",
    },
    {
      name: "Nalini S.",
      rating: 5,
      text: "The brand guidelines are thorough and beautifully designed.",
    },
  ],
};

const OFFICER_PERMISSIONS = [
  { id: "manage_services", label: "Manage Services" },
  { id: "toggle_services", label: "Enable / Disable Services" },
  { id: "upload_portfolio", label: "Upload Portfolio Work" },
  { id: "add_reviews", label: "Add Client Reviews" },
  { id: "respond_inquiries", label: "Respond to Customer Inquiries" },
  { id: "manage_contact", label: "Manage Contact Form Submissions" },
];

// ─── Star Rating ──────────────────────────────────────────────────────────────
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i <= rating ? "star-gold fill-current" : "text-muted-foreground"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({
  review,
}: { review: { name: string; rating: number; text: string } }) {
  return (
    <div className="p-3 rounded-lg bg-background/40 border border-border/50">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-foreground">
          {review.name}
        </span>
        <StarRating rating={review.rating} />
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        {review.text}
      </p>
    </div>
  );
}

// ─── Inquiry Form ─────────────────────────────────────────────────────────────
function InquiryForm({ service, index }: { service: Service; index: number }) {
  const actor = useBackend();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [blockedError, setBlockedError] = useState(false);

  // Check block status on mount
  useEffect(() => {
    const userCode = localStorage.getItem(KEYS.USER_CODE);
    if (userCode) {
      const users = lsGet<AAGUser[]>(KEYS.USERS, []);
      const me = users.find((u) => u.userCode === userCode);
      if (me?.isBlocked) setBlockedError(true);
    }
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Check block status again on submit
    const userCode = localStorage.getItem(KEYS.USER_CODE) ?? "";
    const users = lsGet<AAGUser[]>(KEYS.USERS, []);
    const me = users.find((u) => u.userCode === userCode);
    if (me?.isBlocked) {
      setBlockedError(true);
      toast.error("You have been blocked from submitting inquiries.");
      return;
    }

    if (!actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    if (!name.trim() || !contact.trim() || !message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsSubmitting(true);
    try {
      const result = await actor.submitInquiry(
        service.id,
        service.name,
        name.trim(),
        message.trim(),
        contact.trim(),
      );
      if (result) {
        // Save to local store with userCode
        const localInquiries = lsGet<AAGInquiryLocal[]>(
          KEYS.INQUIRIES_LOCAL,
          [],
        );
        localInquiries.push({
          id: `${Date.now()}-${Math.random()}`,
          serviceId: service.id.toString(),
          serviceName: service.name,
          visitorName: name.trim(),
          message: message.trim(),
          contact: contact.trim(),
          userCode,
          submittedAt: Date.now(),
        });
        lsSet(KEYS.INQUIRIES_LOCAL, localInquiries);

        toast.success("Inquiry sent! We'll get back to you soon.");
        setSubmitted(true);
        setName("");
        setContact("");
        setMessage("");
      } else {
        toast.error("Failed to send inquiry. Please try again.");
      }
    } catch {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  if (blockedError) {
    return (
      <div
        className="text-center py-4 px-4 rounded-xl bg-destructive/10 border border-destructive/30"
        data-ocid={`service.error_state.${index}`}
      >
        <ShieldOff className="w-7 h-7 mx-auto mb-2 text-destructive" />
        <p className="text-sm font-semibold text-destructive">
          Access Restricted
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          You have been blocked from submitting inquiries.
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-6 px-4 rounded-xl bg-primary/10 border border-primary/30"
        data-ocid="service.success_state"
      >
        <Sparkles className="w-8 h-8 mx-auto mb-2 text-primary" />
        <p className="text-sm font-semibold text-foreground">Inquiry Sent!</p>
        <p className="text-xs text-muted-foreground mt-1">
          We'll contact you shortly.
        </p>
        <button
          type="button"
          className="text-xs text-primary mt-3 underline underline-offset-2"
          onClick={() => setSubmitted(false)}
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-2.5"
      data-ocid={`service.inquiry_form.${index}`}
    >
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
        Request a Quote
      </p>
      <Input
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="h-8 text-sm bg-background/50 border-border/60 focus:border-primary/60"
        required
      />
      <Input
        placeholder="Phone or email"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className="h-8 text-sm bg-background/50 border-border/60 focus:border-primary/60"
        required
      />
      <Textarea
        placeholder="Tell us about your project..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="text-sm resize-none bg-background/50 border-border/60 focus:border-primary/60 min-h-[70px]"
        required
      />
      <Button
        type="submit"
        disabled={isSubmitting || !actor}
        className="w-full h-8 text-sm btn-cyan rounded-lg"
        data-ocid={`service.submit_button.${index}`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
            Send Inquiry
          </>
        )}
      </Button>
    </form>
  );
}

// ─── Service Card ─────────────────────────────────────────────────────────────
interface ServiceCardProps {
  service: Service;
  index: number;
  isAdmin: boolean;
  adminPassword: string;
  onToggle: (serviceId: bigint) => void;
}

function ServiceCard({
  service,
  index,
  isAdmin,
  adminPassword,
  onToggle,
}: ServiceCardProps) {
  const actor = useBackend();
  const [isToggling, setIsToggling] = useState(false);
  const reviews = SERVICE_REVIEWS[service.name] ?? [];
  const icon = SERVICE_ICONS[service.name];

  async function handleToggle() {
    if (!actor) return;
    setIsToggling(true);
    try {
      const result = await actor.toggleServiceAvailability(
        service.id,
        adminPassword,
      );
      if (result) {
        onToggle(service.id);
        toast.success(`${service.name} availability updated.`);
      } else {
        toast.error("Failed to update service availability.");
      }
    } catch {
      toast.error("An error occurred.");
    } finally {
      setIsToggling(false);
    }
  }

  return (
    <motion.div
      data-ocid={`service.item.${index}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className={`relative glass rounded-2xl card-hover flex flex-col ${
        !service.isAvailable ? "opacity-60 grayscale-[40%]" : ""
      }`}
    >
      {/* Unavailable badge — pointer-events-none so it never blocks form */}
      {!service.isAvailable && (
        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <Badge
            variant="secondary"
            className="bg-muted/80 text-muted-foreground border border-border text-xs font-semibold"
          >
            Unavailable
          </Badge>
        </div>
      )}

      {/* Admin toggle — constrained to top-right, pointer-events-auto only on the toggle itself */}
      {isAdmin && (
        <div
          className="absolute top-3 right-3 z-10 flex items-center gap-1.5 glass rounded-full px-2 py-1"
          data-ocid={`service.toggle.${index}`}
        >
          {isToggling ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
          ) : (
            <>
              <Switch
                checked={service.isAvailable}
                onCheckedChange={handleToggle}
                className="scale-75"
              />
              <span className="text-xs text-muted-foreground">
                {service.isAvailable ? "On" : "Off"}
              </span>
            </>
          )}
        </div>
      )}

      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Header */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/15 text-primary border border-primary/20 flex-shrink-0">
            {icon}
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-foreground leading-tight">
              {service.name}
            </h3>
            <div className="flex items-center gap-1 mt-0.5">
              <div
                className={`w-1.5 h-1.5 rounded-full ${service.isAvailable ? "bg-green-400" : "bg-muted-foreground"}`}
              />
              <span className="text-xs text-muted-foreground">
                {service.isAvailable ? "Available" : "Unavailable"}
              </span>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-2">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-border/40" />

        {/* Inquiry form */}
        <InquiryForm service={service} index={index} />
      </div>
    </motion.div>
  );
}

// ─── Welcome Modal ────────────────────────────────────────────────────────────
interface WelcomeModalProps {
  open: boolean;
  onComplete: (name: string, code: string) => void;
}

function WelcomeModal({ open, onComplete }: WelcomeModalProps) {
  const [name, setName] = useState("");
  const [step, setStep] = useState<"enter" | "reveal">("enter");
  const [generatedCode, setGeneratedCode] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    const code = generateUserCode();
    setGeneratedCode(code);
    setStep("reveal");

    // Save user to localStorage
    const users = lsGet<AAGUser[]>(KEYS.USERS, []);
    const existing = users.find(
      (u) => u.name.toLowerCase() === name.trim().toLowerCase(),
    );
    if (!existing) {
      users.push({
        userCode: code,
        name: name.trim(),
        isBlocked: false,
        registeredAt: Date.now(),
      });
      lsSet(KEYS.USERS, users);
    }
    lsSet(KEYS.USER_CODE, code);
    lsSet(KEYS.USER_NAME, name.trim());
  }

  function handleEnterSite() {
    onComplete(name.trim(), generatedCode);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          data-ocid="welcome.dialog"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-full max-w-md rounded-2xl border border-border/60 p-8 shadow-2xl"
            style={{ background: "#0d0d14" }}
          >
            {step === "enter" ? (
              <>
                <div className="text-center mb-7">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/15 border border-primary/30 mb-4">
                    <Sparkles className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="font-display font-black text-2xl text-foreground mb-2">
                    Welcome to{" "}
                    <span className="text-gradient-cyan">A AND A GROUP</span>
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Your creative partner for all digital services. Please enter
                    your name to get started.
                  </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label
                      htmlFor="visitor-name"
                      className="text-sm text-muted-foreground mb-1.5 block"
                    >
                      Your Name
                    </Label>
                    <Input
                      id="visitor-name"
                      placeholder="Enter your name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-background/50 border-border/60 focus:border-primary/60 h-11 text-base"
                      autoFocus
                      required
                      data-ocid="welcome.name_input"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={!name.trim()}
                    className="w-full btn-cyan h-11 text-base font-bold rounded-xl"
                    data-ocid="welcome.submit_button"
                  >
                    <ChevronRight className="w-5 h-5 mr-1.5" />
                    Continue
                  </Button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-green-500/15 border border-green-500/30 mb-4">
                  <UserCheck className="w-8 h-8 text-green-400" />
                </div>
                <h2 className="font-display font-black text-2xl text-foreground mb-2">
                  Welcome, <span className="text-gradient-cyan">{name}!</span>
                </h2>
                <p className="text-sm text-muted-foreground mb-5">
                  Your unique user code has been generated. Keep it safe — it
                  identifies you in our system.
                </p>
                <div className="rounded-xl border border-primary/30 bg-primary/10 p-4 mb-6">
                  <p className="text-xs text-muted-foreground mb-1 font-medium uppercase tracking-wider">
                    Your User Code
                  </p>
                  <p className="font-display font-black text-4xl text-gradient-cyan tracking-widest">
                    {generatedCode}
                  </p>
                </div>
                <Button
                  onClick={handleEnterSite}
                  className="w-full btn-cyan h-11 text-base font-bold rounded-xl"
                  data-ocid="welcome.submit_button"
                >
                  <ChevronRight className="w-5 h-5 mr-1.5" />
                  Enter Site
                </Button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Admin Portal ─────────────────────────────────────────────────────────────
type AdminSection =
  | "dashboard"
  | "users"
  | "officers"
  | "services"
  | "portfolio"
  | "reviews"
  | "blocklist"
  | "settings";

interface AdminPortalProps {
  open: boolean;
  onClose: () => void;
  services: Service[];
  adminPassword: string;
  onToggleService: (serviceId: bigint) => void;
}

function AdminPortal({
  open,
  onClose,
  services,
  adminPassword,
  onToggleService,
}: AdminPortalProps) {
  const actor = useBackend();
  const [activeSection, setActiveSection] = useState<AdminSection>("dashboard");
  const [users, setUsers] = useState<AAGUser[]>([]);
  const [officers, setOfficers] = useState<AAGOfficer[]>([]);
  const [localInquiries, setLocalInquiries] = useState<AAGInquiryLocal[]>([]);
  const [userSearch, setUserSearch] = useState("");

  // Officer promotion form
  const [promoteCode, setPromoteCode] = useState("");
  const [promotePerms, setPromotePerms] = useState<string[]>([]);
  const [editingOfficer, setEditingOfficer] = useState<string | null>(null);

  // Service toggle states
  const [togglingService, setTogglingService] = useState<string | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally re-reads localStorage only when open changes
  useEffect(() => {
    if (open) {
      setUsers(lsGet<AAGUser[]>(KEYS.USERS, []));
      setOfficers(lsGet<AAGOfficer[]>(KEYS.OFFICERS, []));
      setLocalInquiries(lsGet<AAGInquiryLocal[]>(KEYS.INQUIRIES_LOCAL, []));
    }
  }, [open]);

  function handleBlockUser(userCode: string) {
    const updated = users.map((u) =>
      u.userCode === userCode ? { ...u, isBlocked: true } : u,
    );
    lsSet(KEYS.USERS, updated);
    setUsers(updated);
    toast.success("User blocked.");
  }

  function handleUnblockUser(userCode: string) {
    const updated = users.map((u) =>
      u.userCode === userCode ? { ...u, isBlocked: false } : u,
    );
    lsSet(KEYS.USERS, updated);
    setUsers(updated);
    toast.success("User unblocked.");
  }

  function handlePromoteOfficer() {
    if (promoteCode.length !== 7 || !/^\d{7}$/.test(promoteCode)) {
      toast.error("Please enter a valid 7-digit user code.");
      return;
    }
    const user = users.find((u) => u.userCode === promoteCode);
    if (!user) {
      toast.error("User not found with that code.");
      return;
    }
    const existing = officers.find((o) => o.userCode === promoteCode);
    if (existing) {
      // Update permissions
      const updated = officers.map((o) =>
        o.userCode === promoteCode ? { ...o, permissions: promotePerms } : o,
      );
      lsSet(KEYS.OFFICERS, updated);
      setOfficers(updated);
      toast.success("Officer permissions updated.");
    } else {
      const newOfficer: AAGOfficer = {
        userCode: promoteCode,
        name: user.name,
        permissions: promotePerms,
        promotedAt: Date.now(),
      };
      const updated = [...officers, newOfficer];
      lsSet(KEYS.OFFICERS, updated);
      setOfficers(updated);
      toast.success(`${user.name} promoted to Officer!`);
    }
    setPromoteCode("");
    setPromotePerms([]);
    setEditingOfficer(null);
  }

  function handleDemoteOfficer(userCode: string) {
    const updated = officers.filter((o) => o.userCode !== userCode);
    lsSet(KEYS.OFFICERS, updated);
    setOfficers(updated);
    toast.success("Officer demoted.");
  }

  function handleStartEditOfficer(officer: AAGOfficer) {
    setEditingOfficer(officer.userCode);
    setPromoteCode(officer.userCode);
    setPromotePerms([...officer.permissions]);
  }

  async function handleToggleService(serviceId: bigint) {
    if (!actor) return;
    const idStr = serviceId.toString();
    setTogglingService(idStr);
    try {
      const result = await actor.toggleServiceAvailability(
        serviceId,
        adminPassword,
      );
      if (result) {
        onToggleService(serviceId);
        toast.success("Service availability updated.");
      } else {
        toast.error("Failed to update service.");
      }
    } catch {
      toast.error("An error occurred.");
    } finally {
      setTogglingService(null);
    }
  }

  function formatDate(ts: number) {
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.userCode.includes(userSearch),
  );

  const blockedUsers = users.filter((u) => u.isBlocked);

  const navItems: {
    id: AdminSection;
    label: string;
    icon: React.ReactNode;
    ocid: string;
  }[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
      ocid: "admin.nav.dashboard_link",
    },
    {
      id: "users",
      label: "User Management",
      icon: <Users className="w-4 h-4" />,
      ocid: "admin.nav.users_link",
    },
    {
      id: "officers",
      label: "Officer Management",
      icon: <UserPlus className="w-4 h-4" />,
      ocid: "admin.nav.officers_link",
    },
    {
      id: "services",
      label: "Services Management",
      icon: <BriefcaseBusiness className="w-4 h-4" />,
      ocid: "admin.nav.services_link",
    },
    {
      id: "portfolio",
      label: "Portfolio Management",
      icon: <ImageIcon className="w-4 h-4" />,
      ocid: "admin.nav.portfolio_link",
    },
    {
      id: "reviews",
      label: "Reviews Management",
      icon: <Star className="w-4 h-4" />,
      ocid: "admin.nav.reviews_link",
    },
    {
      id: "blocklist",
      label: "Spam / Block List",
      icon: <ShieldOff className="w-4 h-4" />,
      ocid: "admin.nav.blocklist_link",
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-4 h-4" />,
      ocid: "admin.nav.settings_link",
    },
  ];

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex"
      style={{ background: "#0a0a0f" }}
      data-ocid="admin.portal_overlay"
    >
      {/* Sidebar */}
      <div
        className="w-64 flex-shrink-0 flex flex-col border-r h-full"
        style={{
          background: "#0d0d14",
          borderColor: "oklch(0.28 0.025 265 / 0.5)",
        }}
      >
        {/* Branding */}
        <div
          className="p-5 border-b"
          style={{ borderColor: "oklch(0.28 0.025 265 / 0.5)" }}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-display font-black text-sm text-foreground leading-tight">
                A AND A GROUP
              </p>
              <p className="text-[10px] text-muted-foreground">Admin Portal</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
            <ShieldCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span className="text-xs font-semibold text-primary">
              Master Admin
            </span>
          </div>
        </div>

        {/* Nav */}
        <ScrollArea className="flex-1 py-3">
          <nav className="space-y-0.5 px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                  activeSection === item.id
                    ? "bg-primary/15 text-primary border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
                data-ocid={item.ocid}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </ScrollArea>

        {/* Exit */}
        <div
          className="p-3 border-t"
          style={{ borderColor: "oklch(0.28 0.025 265 / 0.5)" }}
        >
          <button
            type="button"
            onClick={onClose}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-destructive/10 hover:border-destructive/30 border border-transparent transition-all"
            data-ocid="admin.exit_button"
          >
            <LogOut className="w-4 h-4" />
            Exit Portal
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div
          className="h-14 flex items-center justify-between px-6 border-b flex-shrink-0"
          style={{
            background: "#0d0d14",
            borderColor: "oklch(0.28 0.025 265 / 0.5)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground font-display">
              {navItems.find((n) => n.id === activeSection)?.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-muted-foreground">
              Master Admin Active
            </span>
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1">
          <div className="p-6">
            {/* ── Dashboard ── */}
            {activeSection === "dashboard" && (
              <div data-ocid="admin.dashboard.section">
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Dashboard Overview
                </h2>

                {/* Analytics cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    {
                      label: "Total Users",
                      value: users.length,
                      icon: <Users className="w-5 h-5" />,
                      color: "text-primary",
                      bg: "bg-primary/10 border-primary/20",
                    },
                    {
                      label: "Total Inquiries",
                      value: localInquiries.length,
                      icon: <MessageSquare className="w-5 h-5" />,
                      color: "text-accent",
                      bg: "bg-accent/10 border-accent/20",
                    },
                    {
                      label: "Active Services",
                      value: services.filter((s) => s.isAvailable).length,
                      icon: <CheckSquare className="w-5 h-5" />,
                      color: "text-green-400",
                      bg: "bg-green-500/10 border-green-500/20",
                    },
                    {
                      label: "Blocked Users",
                      value: blockedUsers.length,
                      icon: <ShieldOff className="w-5 h-5" />,
                      color: "text-destructive",
                      bg: "bg-destructive/10 border-destructive/20",
                    },
                  ].map((card) => (
                    <div
                      key={card.label}
                      className={`rounded-xl border p-4 ${card.bg}`}
                      style={{ background: "#111118" }}
                    >
                      <div
                        className={`flex items-center justify-between mb-3 ${card.color}`}
                      >
                        {card.icon}
                        <span className="font-display font-black text-2xl text-foreground">
                          {card.value}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground font-medium">
                        {card.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Recent inquiries */}
                <div
                  className="rounded-xl border border-border/40 overflow-hidden"
                  style={{ background: "#111118" }}
                >
                  <div className="px-4 py-3 border-b border-border/30 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-primary" />
                    <h3 className="font-display font-semibold text-sm text-foreground">
                      Recent Inquiries
                    </h3>
                  </div>
                  {localInquiries.length === 0 ? (
                    <div
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="admin.dashboard.empty_state"
                    >
                      <MessageCircle className="w-7 h-7 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No inquiries yet.</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border/30 hover:bg-transparent">
                          <TableHead className="text-xs text-muted-foreground">
                            Service
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Name
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Contact
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            User Code
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Date
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {localInquiries
                          .slice(-5)
                          .reverse()
                          .map((inq, i) => (
                            <TableRow
                              key={inq.id}
                              className="border-border/20 hover:bg-white/3"
                              data-ocid={`admin.dashboard.row.${i + 1}`}
                            >
                              <TableCell className="text-xs font-medium text-primary">
                                {inq.serviceName}
                              </TableCell>
                              <TableCell className="text-xs text-foreground">
                                {inq.visitorName}
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground">
                                {inq.contact}
                              </TableCell>
                              <TableCell className="text-xs font-mono text-accent">
                                {inq.userCode || "—"}
                              </TableCell>
                              <TableCell className="text-xs text-muted-foreground">
                                {formatDate(inq.submittedAt)}
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </div>
            )}

            {/* ── User Management ── */}
            {activeSection === "users" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  User Management
                </h2>
                <div className="mb-4">
                  <Input
                    placeholder="Search by name or user code..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="max-w-sm bg-background/50 border-border/60 h-9"
                    data-ocid="admin.users.search_input"
                  />
                </div>
                <div
                  className="rounded-xl border border-border/40 overflow-hidden"
                  style={{ background: "#111118" }}
                >
                  {filteredUsers.length === 0 ? (
                    <div
                      className="text-center py-12 text-muted-foreground"
                      data-ocid="admin.users.empty_state"
                    >
                      <Users className="w-7 h-7 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No users found.</p>
                    </div>
                  ) : (
                    <Table data-ocid="admin.users.table">
                      <TableHeader>
                        <TableRow className="border-border/30 hover:bg-transparent">
                          <TableHead className="text-xs text-muted-foreground">
                            User Code
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Name
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Registered
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Status
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.map((user, i) => (
                          <TableRow
                            key={user.userCode}
                            className="border-border/20 hover:bg-white/3"
                            data-ocid={`admin.users.row.${i + 1}`}
                          >
                            <TableCell className="text-xs font-mono text-accent font-semibold">
                              {user.userCode}
                            </TableCell>
                            <TableCell className="text-xs text-foreground font-medium">
                              {user.name}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {formatDate(user.registeredAt)}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant="secondary"
                                className={`text-xs ${
                                  user.isBlocked
                                    ? "bg-destructive/20 text-destructive border-destructive/30"
                                    : "bg-green-500/20 text-green-400 border-green-500/30"
                                }`}
                              >
                                {user.isBlocked ? "Blocked" : "Active"}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {user.isBlocked ? (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    handleUnblockUser(user.userCode)
                                  }
                                  className="h-7 text-xs border-green-500/30 text-green-400 hover:bg-green-500/10"
                                  data-ocid={`admin.users.block_button.${i + 1}`}
                                >
                                  <UserCheck className="w-3 h-3 mr-1" />
                                  Unblock
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleBlockUser(user.userCode)}
                                  className="h-7 text-xs border-destructive/30 text-destructive hover:bg-destructive/10"
                                  data-ocid={`admin.users.block_button.${i + 1}`}
                                >
                                  <UserMinus className="w-3 h-3 mr-1" />
                                  Block
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </div>
            )}

            {/* ── Officer Management ── */}
            {activeSection === "officers" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Officer Management
                </h2>

                {/* Promote form */}
                <div
                  className="rounded-xl border border-border/40 p-5 mb-6"
                  style={{ background: "#111118" }}
                >
                  <h3 className="font-display font-semibold text-sm text-foreground mb-4 flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-primary" />
                    {editingOfficer
                      ? "Edit Officer Permissions"
                      : "Promote to Officer"}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-xs text-muted-foreground mb-1.5 block">
                        7-Digit User Code
                      </Label>
                      <Input
                        placeholder="e.g. 4837291"
                        value={promoteCode}
                        onChange={(e) =>
                          setPromoteCode(
                            e.target.value.replace(/\D/g, "").slice(0, 7),
                          )
                        }
                        className="max-w-xs bg-background/50 border-border/60 h-9 font-mono"
                        maxLength={7}
                        data-ocid="admin.officers.promote_input"
                        readOnly={!!editingOfficer}
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-muted-foreground mb-2.5 block">
                        Permissions
                      </Label>
                      <div className="grid sm:grid-cols-2 gap-2.5">
                        {OFFICER_PERMISSIONS.map((perm) => (
                          <div
                            key={perm.id}
                            className="flex items-center gap-2.5 cursor-pointer group"
                          >
                            <Checkbox
                              id={`perm-${perm.id}`}
                              checked={promotePerms.includes(perm.id)}
                              onCheckedChange={(checked) => {
                                setPromotePerms((prev) =>
                                  checked
                                    ? [...prev, perm.id]
                                    : prev.filter((p) => p !== perm.id),
                                );
                              }}
                              className="border-border/60"
                            />
                            <label
                              htmlFor={`perm-${perm.id}`}
                              className="text-xs text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer"
                            >
                              {perm.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handlePromoteOfficer}
                        disabled={promoteCode.length !== 7}
                        className="btn-cyan h-9 text-sm"
                        data-ocid="admin.officers.promote_button"
                      >
                        <UserPlus className="w-3.5 h-3.5 mr-1.5" />
                        {editingOfficer
                          ? "Update Permissions"
                          : "Promote to Officer"}
                      </Button>
                      {editingOfficer && (
                        <Button
                          variant="outline"
                          onClick={() => {
                            setEditingOfficer(null);
                            setPromoteCode("");
                            setPromotePerms([]);
                          }}
                          className="h-9 text-sm border-border/60"
                          data-ocid="admin.officers.cancel_button"
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Officers table */}
                <div
                  className="rounded-xl border border-border/40 overflow-hidden"
                  style={{ background: "#111118" }}
                >
                  <div className="px-4 py-3 border-b border-border/30">
                    <h3 className="font-display font-semibold text-sm text-foreground">
                      Current Officers ({officers.length})
                    </h3>
                  </div>
                  {officers.length === 0 ? (
                    <div
                      className="text-center py-10 text-muted-foreground"
                      data-ocid="admin.officers.empty_state"
                    >
                      <UserPlus className="w-7 h-7 mx-auto mb-2 opacity-30" />
                      <p className="text-sm">No officers yet.</p>
                    </div>
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow className="border-border/30 hover:bg-transparent">
                          <TableHead className="text-xs text-muted-foreground">
                            Code
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Name
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Permissions
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Promoted
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {officers.map((officer, i) => (
                          <TableRow
                            key={officer.userCode}
                            className="border-border/20 hover:bg-white/3"
                            data-ocid={`admin.officers.row.${i + 1}`}
                          >
                            <TableCell className="text-xs font-mono text-accent font-semibold">
                              {officer.userCode}
                            </TableCell>
                            <TableCell className="text-xs text-foreground font-medium">
                              {officer.name}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground max-w-[200px]">
                              {officer.permissions.length === 0
                                ? "No permissions"
                                : officer.permissions
                                    .map(
                                      (p) =>
                                        OFFICER_PERMISSIONS.find(
                                          (op) => op.id === p,
                                        )?.label ?? p,
                                    )
                                    .join(", ")}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {formatDate(officer.promotedAt)}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1.5">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    handleStartEditOfficer(officer)
                                  }
                                  className="h-7 text-xs border-primary/30 text-primary hover:bg-primary/10"
                                  data-ocid={`admin.officers.edit_button.${i + 1}`}
                                >
                                  Edit
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    handleDemoteOfficer(officer.userCode)
                                  }
                                  className="h-7 text-xs border-destructive/30 text-destructive hover:bg-destructive/10"
                                  data-ocid={`admin.officers.demote_button.${i + 1}`}
                                >
                                  <UserMinus className="w-3 h-3 mr-1" />
                                  Demote
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </div>
            )}

            {/* ── Services Management ── */}
            {activeSection === "services" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Services Management
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((service, i) => (
                    <div
                      key={service.id.toString()}
                      className="rounded-xl border border-border/40 p-4 flex items-center justify-between gap-3"
                      style={{ background: "#111118" }}
                      data-ocid={`admin.services.item.${i + 1}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex items-center justify-center w-9 h-9 rounded-lg flex-shrink-0 ${
                            service.isAvailable
                              ? "bg-primary/15 text-primary border border-primary/20"
                              : "bg-muted/30 text-muted-foreground border border-border/40"
                          }`}
                        >
                          {SERVICE_ICONS[service.name]}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-foreground truncate">
                            {service.name}
                          </p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${service.isAvailable ? "bg-green-400" : "bg-muted-foreground"}`}
                            />
                            <span className="text-[10px] text-muted-foreground">
                              {service.isAvailable ? "Active" : "Disabled"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {togglingService === service.id.toString() ? (
                          <Loader2 className="w-4 h-4 animate-spin text-primary" />
                        ) : (
                          <Switch
                            checked={service.isAvailable}
                            onCheckedChange={() =>
                              handleToggleService(service.id)
                            }
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── Portfolio Management ── */}
            {activeSection === "portfolio" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Portfolio Management
                </h2>
                <div
                  className="rounded-xl border border-border/40 p-12 text-center"
                  style={{ background: "#111118" }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    Portfolio Management
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Upload and manage your portfolio work here. Showcase your
                    best projects to attract more clients.
                  </p>
                  <Badge
                    variant="secondary"
                    className="mt-4 bg-primary/10 text-primary border-primary/20"
                  >
                    Coming Soon
                  </Badge>
                </div>
              </div>
            )}

            {/* ── Reviews Management ── */}
            {activeSection === "reviews" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Reviews Management
                </h2>
                <div
                  className="rounded-xl border border-border/40 p-12 text-center"
                  style={{ background: "#111118" }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center mx-auto mb-4">
                    <Star className="w-7 h-7 text-yellow-400" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    Reviews Management
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Add, edit, and manage client reviews and testimonials for
                    each service.
                  </p>
                  <Badge
                    variant="secondary"
                    className="mt-4 bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
                  >
                    Coming Soon
                  </Badge>
                </div>
              </div>
            )}

            {/* ── Spam / Block List ── */}
            {activeSection === "blocklist" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Spam / Block List
                </h2>
                <div
                  className="rounded-xl border border-border/40 overflow-hidden"
                  style={{ background: "#111118" }}
                >
                  {blockedUsers.length === 0 ? (
                    <div
                      className="text-center py-12 text-muted-foreground"
                      data-ocid="admin.blocklist.empty_state"
                    >
                      <ShieldCheck className="w-7 h-7 mx-auto mb-2 opacity-30 text-green-400" />
                      <p className="text-sm">No blocked users.</p>
                    </div>
                  ) : (
                    <Table data-ocid="admin.blocklist.table">
                      <TableHeader>
                        <TableRow className="border-border/30 hover:bg-transparent">
                          <TableHead className="text-xs text-muted-foreground">
                            User Code
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Name
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Registered
                          </TableHead>
                          <TableHead className="text-xs text-muted-foreground">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {blockedUsers.map((user, i) => (
                          <TableRow
                            key={user.userCode}
                            className="border-border/20 hover:bg-white/3"
                            data-ocid={`admin.blocklist.row.${i + 1}`}
                          >
                            <TableCell className="text-xs font-mono text-destructive font-semibold">
                              {user.userCode}
                            </TableCell>
                            <TableCell className="text-xs text-foreground font-medium">
                              {user.name}
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                              {formatDate(user.registeredAt)}
                            </TableCell>
                            <TableCell>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleUnblockUser(user.userCode)}
                                className="h-7 text-xs border-green-500/30 text-green-400 hover:bg-green-500/10"
                                data-ocid={`admin.blocklist.unblock_button.${i + 1}`}
                              >
                                <UserCheck className="w-3 h-3 mr-1" />
                                Unblock
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </div>
            )}

            {/* ── Settings ── */}
            {activeSection === "settings" && (
              <div>
                <h2 className="font-display font-bold text-xl text-foreground mb-6">
                  Settings
                </h2>
                <div className="space-y-4 max-w-lg">
                  {/* Admin info card */}
                  <div
                    className="rounded-xl border border-primary/20 p-5 flex items-center gap-4"
                    style={{ background: "#111118" }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-primary">
                        Master Admin
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        You have full administrative access
                      </p>
                    </div>
                  </div>

                  {/* Settings details */}
                  <div
                    className="rounded-xl border border-border/40 divide-y divide-border/30"
                    style={{ background: "#111118" }}
                  >
                    {[
                      {
                        label: "Platform",
                        value: "A AND A GROUP",
                        icon: <Sparkles className="w-4 h-4 text-primary" />,
                      },
                      {
                        label: "Master Admin Email",
                        value: "workfora.agroup@zohomail.in",
                        icon: <Mail className="w-4 h-4 text-accent" />,
                      },
                      {
                        label: "Admin PIN",
                        value: "••••",
                        icon: <Lock className="w-4 h-4 text-yellow-400" />,
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between px-4 py-3"
                      >
                        <div className="flex items-center gap-2.5">
                          {item.icon}
                          <span className="text-xs text-muted-foreground">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-xs font-medium text-foreground">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-xl border border-green-500/20 bg-green-500/5 px-4 py-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                    <p className="text-xs text-green-400 font-medium">
                      You are logged in as Master Admin
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}

// ─── Admin PIN Entry ──────────────────────────────────────────────────────────
interface AdminPINEntryProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const ADMIN_PIN = "1207";

function AdminPINEntry({ open, onClose, onSuccess }: AdminPINEntryProps) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      if (pin === ADMIN_PIN) {
        setPin("");
        setError("");
        onSuccess();
      } else {
        setError("Invalid PIN. Access denied.");
      }
      setIsLoading(false);
    }, 600);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) {
          setPin("");
          setError("");
          onClose();
        }
      }}
    >
      <DialogContent
        className="max-w-sm border-border"
        style={{ background: "#0d0d14" }}
      >
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-primary" />
            </div>
            <DialogTitle className="font-display text-lg">
              Admin Portal
            </DialogTitle>
          </div>
          <DialogDescription className="text-muted-foreground text-sm">
            Enter the 4-digit Admin PIN to access the portal.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label
              htmlFor="admin-pin"
              className="text-xs text-muted-foreground mb-1.5 block"
            >
              Admin PIN
            </Label>
            <Input
              id="admin-pin"
              type="password"
              placeholder="Enter 4-digit PIN"
              value={pin}
              maxLength={4}
              onChange={(e) => {
                setPin(e.target.value.replace(/\D/g, "").slice(0, 4));
                setError("");
              }}
              className="bg-background/50 border-border/60 h-11 text-center text-xl tracking-[0.5em] font-mono"
              autoComplete="off"
              data-ocid="admin.pin_input"
            />
            {error && (
              <p
                className="text-xs text-destructive mt-1.5 flex items-center gap-1"
                data-ocid="admin.pin_error_state"
              >
                <ShieldOff className="w-3 h-3" />
                {error}
              </p>
            )}
          </div>
          <Button
            type="submit"
            disabled={isLoading || pin.length !== 4}
            className="w-full btn-cyan h-10"
            data-ocid="admin.pin_submit_button"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Verifying...
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 mr-2" />
                Access Portal
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Floating Support Button ──────────────────────────────────────────────────
function FloatingSupportButton() {
  const [open, setOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div
      ref={popoverRef}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="glass-strong rounded-2xl p-4 w-64 shadow-xl border-primary/20"
            data-ocid="support.popover"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-bold text-foreground font-display">
                  Having trouble?
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Contact us for help!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="support.close_button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <a
                href="https://wa.me/917380869635"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition-colors text-sm text-green-400 font-medium"
              >
                <SiWhatsapp className="w-4 h-4 flex-shrink-0" />
                Chat on WhatsApp
                <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
              </a>
              <a
                href="mailto:workfora.agroup@zohomail.in"
                className="flex items-center gap-2.5 p-2.5 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors text-sm text-primary font-medium"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                Send an Email
                <ExternalLink className="w-3 h-3 ml-auto opacity-60" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full btn-cyan flex items-center justify-center shadow-xl glow-cyan animate-pulse-glow"
        aria-label="Support"
        data-ocid="support.open_modal_button"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <HeadphonesIcon className="w-5 h-5" />
        )}
      </motion.button>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const { actor, isFetching } = useActor();
  const [services, setServices] = useState<Service[]>([]);
  const [isLoadingServices, setIsLoadingServices] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPassword] = useState("aandagroup2024");
  const [showAdminPortal, setShowAdminPortal] = useState(false);
  const [showPINEntry, setShowPINEntry] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Welcome modal state
  const [showWelcome, setShowWelcome] = useState(false);

  // On mount: check if user has visited before
  useEffect(() => {
    const existingCode = localStorage.getItem(KEYS.USER_CODE);
    if (!existingCode) {
      setShowWelcome(true);
    }
  }, []);

  // Load services when actor is ready
  useEffect(() => {
    if (!actor || isFetching) return;
    setIsLoadingServices(true);
    actor
      .getServices()
      .then((s) => setServices(s))
      .catch(() => toast.error("Failed to load services."))
      .finally(() => setIsLoadingServices(false));
  }, [actor, isFetching]);

  // Scroll detection for navbar
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function handleWelcomeComplete(_name: string, _code: string) {
    setShowWelcome(false);
  }

  function handlePINSuccess() {
    setShowPINEntry(false);
    setIsAdmin(true);
    setShowAdminPortal(true);
    toast.success("Welcome, Master Admin!");
  }

  function handleExitPortal() {
    setShowAdminPortal(false);
    setIsAdmin(false);
  }

  function handleToggle(serviceId: bigint) {
    setServices((prev) =>
      prev.map((s) =>
        s.id === serviceId ? { ...s, isAvailable: !s.isAvailable } : s,
      ),
    );
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  }

  const navLinks = [
    { label: "Home", id: "home", ocid: "nav.home_link" },
    { label: "Services", id: "services", ocid: "nav.services_link" },
    { label: "Contact", id: "contact", ocid: "nav.contact_link" },
  ];

  return (
    <ActorContext.Provider value={actor}>
      <div className="min-h-screen bg-background text-foreground bg-mesh">
        <Toaster position="top-right" theme="dark" />

        {/* ── Welcome Modal ── */}
        <WelcomeModal open={showWelcome} onComplete={handleWelcomeComplete} />

        {/* ── Admin PIN Entry ── */}
        <AdminPINEntry
          open={showPINEntry}
          onClose={() => setShowPINEntry(false)}
          onSuccess={handlePINSuccess}
        />

        {/* ── Admin Portal (full overlay) ── */}
        <AdminPortal
          open={showAdminPortal}
          onClose={handleExitPortal}
          services={services}
          adminPassword={adminPassword}
          onToggleService={handleToggle}
        />

        {/* ── Navbar ── */}
        <header
          className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            scrolled ? "nav-blur" : "bg-transparent"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display font-black text-lg tracking-tight text-gradient-cyan">
                A AND A GROUP
              </span>
            </motion.div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all"
                  data-ocid={link.ocid}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Desktop Right — no admin button visible to normal visitors */}
            <div className="hidden md:flex items-center gap-2">
              {isAdmin && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setShowAdminPortal(true)}
                  className="border-primary/40 text-primary hover:bg-primary/10 text-xs"
                  data-ocid="admin.panel_button"
                >
                  <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                  Admin Portal
                </Button>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg hover:bg-muted/30 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden nav-blur border-t border-border/30"
              >
                <div className="px-4 py-3 space-y-1">
                  {navLinks.map((link) => (
                    <button
                      type="button"
                      key={link.id}
                      onClick={() => scrollTo(link.id)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all"
                      data-ocid={link.ocid}
                    >
                      {link.label}
                    </button>
                  ))}
                  {isAdmin && (
                    <div className="pt-2 border-t border-border/30">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setShowAdminPortal(true);
                          setMobileMenuOpen(false);
                        }}
                        className="w-full border-primary/40 text-primary hover:bg-primary/10 text-xs"
                        data-ocid="admin.panel_button"
                      >
                        <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
                        Admin Portal
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* ── Hero Section ── */}
          <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient"
          >
            {/* Decorative orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.72 0.22 210), transparent 70%)",
                }}
              />
              <div
                className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full opacity-15"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.68 0.20 290), transparent 70%)",
                }}
              />
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
                style={{
                  background:
                    "radial-gradient(circle, oklch(0.72 0.22 210), oklch(0.68 0.20 290) 50%, transparent 70%)",
                }}
              />
            </div>

            {/* Grid pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(oklch(0.72 0.22 210) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.22 210) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/30 text-xs text-primary font-medium mb-8"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Professional Freelancing Agency
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display font-black text-5xl sm:text-7xl md:text-8xl tracking-tight mb-4"
              >
                <span className="text-gradient-cyan">A AND A</span>
                <br />
                <span className="text-foreground">GROUP</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-2xl sm:text-3xl font-display font-semibold text-muted-foreground mb-4"
              >
                Your Creative Partner
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
              >
                Professional freelancing services tailored to your needs. From
                video editing to brand identity — we bring your vision to life.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="flex flex-wrap gap-4 justify-center"
              >
                <Button
                  size="lg"
                  onClick={() => scrollTo("services")}
                  className="btn-cyan px-8 py-3 text-base rounded-xl font-bold"
                  data-ocid="hero.primary_button"
                >
                  Explore Services
                  <ChevronRight className="w-5 h-5 ml-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollTo("contact")}
                  className="border-border/60 hover:border-primary/40 hover:bg-primary/5 text-base px-8 rounded-xl"
                >
                  Get In Touch
                </Button>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-16 grid grid-cols-3 gap-6 max-w-sm mx-auto"
              >
                {[
                  { value: "12+", label: "Services" },
                  { value: "500+", label: "Projects Done" },
                  { value: "100%", label: "Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-display font-black text-gradient-cyan">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-float"
            >
              <div className="w-5 h-8 rounded-full border border-muted-foreground/40 flex items-start justify-center p-1">
                <div className="w-1 h-2 rounded-full bg-primary/60" />
              </div>
            </motion.div>
          </section>

          {/* ── Services Section ── */}
          <section
            id="services"
            className="py-24 px-4 sm:px-6 max-w-7xl mx-auto"
            data-ocid="services.section"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/30 text-xs text-primary font-medium mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                What We Offer
              </div>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
                Our <span className="text-gradient-cyan">Services</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Comprehensive creative and technical services to fuel your
                brand's growth.
              </p>
            </motion.div>

            {isLoadingServices || isFetching ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {Array.from({ length: 12 }, (_, i) => i).map((i) => (
                  <div
                    key={`skel-${i}`}
                    className="glass rounded-2xl p-5"
                    data-ocid="services.loading_state"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Skeleton className="w-12 h-12 rounded-xl" />
                      <div>
                        <Skeleton className="h-4 w-28 mb-1.5" />
                        <Skeleton className="h-3 w-16" />
                      </div>
                    </div>
                    <Skeleton className="h-16 w-full rounded-lg mb-2" />
                    <Skeleton className="h-16 w-full rounded-lg" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {services.map((service, i) => (
                  <ServiceCard
                    key={service.id.toString()}
                    service={service}
                    index={i + 1}
                    isAdmin={isAdmin}
                    adminPassword={adminPassword}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            )}
          </section>

          {/* ── Contact Section ── */}
          <section id="contact" className="py-24 px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/30 text-xs text-primary font-medium mb-5">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Reach Out
                </div>
                <h2 className="font-display font-black text-4xl sm:text-5xl text-foreground mb-4">
                  Get In <span className="text-gradient-cyan">Touch</span>
                </h2>
                <p className="text-muted-foreground text-lg">
                  Ready to start your project? We'd love to hear from you.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-5">
                <motion.a
                  href="mailto:workfora.agroup@zohomail.in"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0 }}
                  className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 card-hover group"
                  data-ocid="contact.email_link"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/20 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-muted-foreground mb-1">
                      Email Us
                    </p>
                    <p className="text-sm text-foreground break-all">
                      workfora.agroup@zohomail.in
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  href="https://wa.me/917380869635"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 card-hover group border-green-500/20 hover:border-green-500/40"
                  data-ocid="contact.whatsapp_button"
                >
                  <div className="w-14 h-14 rounded-2xl bg-green-500/15 border border-green-500/20 flex items-center justify-center group-hover:bg-green-500/25 transition-colors">
                    <SiWhatsapp className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-muted-foreground mb-1">
                      WhatsApp
                    </p>
                    <p className="text-sm text-foreground">+91 7380869635</p>
                    <p className="text-xs text-green-400 mt-1 font-medium">
                      Chat with us →
                    </p>
                  </div>
                </motion.a>

                <motion.a
                  href="tel:+917380869635"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="glass rounded-2xl p-6 flex flex-col items-center text-center gap-3 card-hover group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent/15 border border-accent/20 flex items-center justify-center group-hover:bg-accent/25 transition-colors">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-muted-foreground mb-1">
                      Call Us
                    </p>
                    <p className="text-sm text-foreground">+91 7380869635</p>
                  </div>
                </motion.a>
              </div>
            </div>
          </section>
        </main>

        {/* ── Footer ── */}
        <footer
          className="border-t border-border/40 bg-background/80 backdrop-blur-sm py-12 px-4 sm:px-6"
          data-ocid="footer.section"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid sm:grid-cols-3 gap-10 mb-10">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-display font-black text-lg text-gradient-cyan">
                    A AND A GROUP
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Your trusted creative partner for all digital services.
                  Quality work, delivered on time.
                </p>
              </div>

              <div>
                <h4 className="font-display font-bold text-sm text-foreground mb-4 uppercase tracking-wider">
                  Contact
                </h4>
                <div className="space-y-2.5">
                  <a
                    href="mailto:workfora.agroup@zohomail.in"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    workfora.agroup@zohomail.in
                  </a>
                  <a
                    href="https://wa.me/917380869635"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-green-400 transition-colors"
                  >
                    <SiWhatsapp className="w-4 h-4 flex-shrink-0" />
                    +91 7380869635
                  </a>
                  <a
                    href="tel:+917380869635"
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0" />
                    7380869635
                  </a>
                </div>
              </div>

              <div>
                <h4 className="font-display font-bold text-sm text-foreground mb-4 uppercase tracking-wider">
                  Follow Us
                </h4>
                <div className="flex gap-3">
                  {[
                    {
                      icon: <Instagram className="w-4 h-4" />,
                      label: "Instagram",
                      href: "#",
                    },
                    {
                      icon: <Twitter className="w-4 h-4" />,
                      label: "Twitter/X",
                      href: "#",
                    },
                    {
                      icon: <Linkedin className="w-4 h-4" />,
                      label: "LinkedIn",
                      href: "#",
                    },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="w-9 h-9 rounded-xl glass border-border/40 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border/30 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} A AND A GROUP. All rights reserved.{" "}
                {/* Hidden admin trigger — barely visible to normal users */}
                <button
                  type="button"
                  onClick={() => setShowPINEntry(true)}
                  className="text-[10px] text-muted-foreground/20 hover:text-muted-foreground/60 transition-colors ml-1 cursor-default"
                  data-ocid="footer.admin_link"
                  aria-label="Admin"
                >
                  Admin Portal
                </button>
              </p>
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                Built with ❤️ using caffeine.ai
              </a>
            </div>
          </div>
        </footer>

        {/* ── Floating Support Button ── */}
        <FloatingSupportButton />

        {/* ── User Code Display (bottom-left, subtle) ── */}
        {!showWelcome && localStorage.getItem(KEYS.USER_CODE) && (
          <div className="fixed bottom-6 left-6 z-40">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass border-border/30 text-[10px] text-muted-foreground/50">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400/60" />
              <span className="font-mono">
                #{localStorage.getItem(KEYS.USER_CODE)}
              </span>
            </div>
          </div>
        )}
      </div>
    </ActorContext.Provider>
  );
}

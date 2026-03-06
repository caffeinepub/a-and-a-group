# A AND A GROUP

## Current State

- Single-page freelancing agency website with 12 service cards
- Each service card has static reviews and an inquiry form (submit button has interaction issues)
- Old admin login via password "aandagroup2024" -- basic modal showing inquiries table
- Backend has: getServices, submitInquiry, toggleServiceAvailability, getInquiries, adminLogin
- Authorization module (access-control) is present
- No user identification system
- No officer/team management
- No block list
- No dedicated Admin Portal page

## Requested Changes (Diff)

### Add

**Backend:**
- `UserRecord` type: { userCode: Text, name: Text, isBlocked: Bool, registeredAt: Int }
- `Officer` type: { userCode: Text, name: Text, permissions: [Permission], promotedAt: Int }
- `Permission` enum: ManageServices, EnableDisableServices, UploadPortfolio, AddReviews, RespondInquiries, ManageContactForms
- `registerUser(name: Text) -> Text` -- generates unique 7-digit code, stores user
- `getUser(userCode: Text) -> ?UserRecord` -- lookup by code
- `getAllUsers() -> [UserRecord]` -- admin only
- `blockUser(userCode: Text) -> Bool` -- master admin only
- `unblockUser(userCode: Text) -> Bool` -- master admin only
- `promoteToOfficer(userCode: Text, permissions: [Permission]) -> Bool` -- master admin only
- `demoteOfficer(userCode: Text) -> Bool` -- master admin only
- `getAllOfficers() -> [Officer]` -- admin only
- `updateOfficerPermissions(userCode: Text, permissions: [Permission]) -> Bool` -- master admin only
- `verifyAdminPin(pin: Text) -> Bool` -- checks PIN "1207"
- `submitInquiry` -- must check if user is blocked before allowing submission
- Analytics counters: total users, total inquiries, active services, blocked users

**Frontend:**
- Visitor welcome modal: ask name on first visit, generate + display 7-digit code, store in localStorage
- Admin Portal: full separate view (not a dialog) with dark sidebar navigation
  - Dashboard: analytics cards (total users, inquiries, services, blocked users)
  - User Management: table of all users with block/unblock actions
  - Officer Management: promote by user code, set permissions per officer, demote
  - Services Management: toggle service availability
  - Portfolio Management: placeholder section (upload UI stub)
  - Reviews Management: placeholder section
  - Spam / Block List: blocked users table with unblock action
  - Settings: master admin info display
- Admin Portal locked behind PIN "1207" entry screen
- Admin Portal link hidden from normal visitors; accessible via secret route or hidden nav trigger
- Service inquiry form fix: ensure form fields and submit button work correctly (remove any pointer-events blocking)

### Modify

- `submitInquiry` backend: add userCode param, check blocked status
- Admin login flow: replace password with PIN "1207"
- Service card inquiry form: debug and fix click/submit issues (ensure no overlay blocking events)
- Navbar: replace "Admin Login" button with hidden Admin Portal trigger (visible only to logged-in admin)

### Remove

- Old `adminLogin(password)` function (keep for compatibility but PIN replaces it in UI)
- Old Admin Panel modal (replaced by full Admin Portal page/view)

## Implementation Plan

1. **Backend**: Add UserRecord, Officer, Permission types; registerUser, getAllUsers, blockUser/unblock, promoteToOfficer/demote, updateOfficerPermissions, verifyAdminPin functions; update submitInquiry to accept userCode and check blocked
2. **Frontend - Visitor flow**: On first load, if no localStorage userCode, show name entry modal. Generate 7-digit code, save to localStorage, call registerUser on backend
3. **Frontend - Admin Portal**: Build AdminPortal component as full-page overlay/route with:
   - PIN entry screen (PIN: 1207)
   - Sidebar nav with 8 sections
   - Dashboard section with 4 analytics cards
   - User Management section (table, block/unblock)
   - Officer Management section (promote by code, permissions checkboxes, demote)
   - Services Management section (toggle switches)
   - Portfolio Management stub
   - Reviews Management stub  
   - Spam/Block List section
   - Settings section
4. **Frontend - Fix service cards**: Ensure InquiryForm has no z-index/pointer-events issues; service card overlay elements must not block form interaction
5. **Frontend - Navigation**: Add hidden "Admin Portal" trigger in footer or via keyboard shortcut; normal visitors see nothing

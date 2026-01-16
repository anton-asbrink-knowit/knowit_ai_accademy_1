# CorpHotel MVP Plan

## Phase 1: Uppstart & Hotellinventering (Målgrupp: Hotellchefen)
**Goal:** Initialize system and allow hotel/room registration.

- [x] **Technical Setup**
    - [ ] Stack: **Vue.js, HTML, JavaScript**
    - [x] Initialize Vue.js project (Vite)
    - [x] Set up project structure to ensure **decoupled business logic** (Core Logic vs. UI)
- [x] **Core Logic (In-Memory)**
    - [x] Define `Hotel` and `RoomType` models
    - [x] Implement `InventoryManager` for handling hotel creation and room counts
- [x] **UI Implementation**
    - [x] Create simple "Hotel Manager" dashboard
    - [x] Form to register a Hotel Name
    - [x] Inputs to define Room Types (e.g., "Single", "Suite") and quantities
    - [x] Visual confirmation of successful registration ("Hotel Ready")

## Phase 2: Bokningsflödet (Målgrupp: De anställda)
**Goal:** Enable users to search and book rooms with inventory checks.

- [ ] **Core Logic**
    - [ ] Define `User` model (Simple ID/Name)
    - [ ] Implement `BookingManager`
    - [ ] Implement availability checking (Real-time, prevent double bookings)
    - [ ] Store active bookings in memory
- [ ] **UI Implementation**
    - [ ] User Login simulation (Input name)
    - [ ] Search interface (Date range, Hotel selection)
    - [ ] Display availability results
    - [ ] "Book" action with immediate success/failure feedback

## Phase 3: Administration & Regelverk (Målgrupp: Företagsadministratörer)
**Goal:** Company management and booking policies.

- [ ] **Core Logic**
    - [ ] Define `Company` model (List of employees)
    - [ ] Implement `PolicyEngine` (Rules: e.g., "Company X NO Suites")
    - [ ] Integrate Policy checks into `BookingManager`
- [ ] **UI Implementation**
    - [ ] Admin Dashboard
    - [ ] Create Company & Add Employees
    - [ ] Policy Configuration form (Select Company -> Select Restriction)
    - [ ] Verify error messages for policy violations in Booking flow

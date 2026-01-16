class PolicyEngine {
    constructor() {
        // Rules stored as: { companyName: string, restrictedRoomType: string }
        this.rules = [];
    }

    addRule(companyName, restrictedRoomType) {
        // Prevent duplicate rules
        const exists = this.rules.some(
            r => r.companyName === companyName && r.restrictedRoomType === restrictedRoomType
        );
        if (!exists) {
            this.rules.push({ companyName, restrictedRoomType });
        }
    }

    removeRule(companyName, restrictedRoomType) {
        this.rules = this.rules.filter(
            r => !(r.companyName === companyName && r.restrictedRoomType === restrictedRoomType)
        );
    }

    getRules() {
        return this.rules;
    }

    isBookingAllowed(companyName, roomType) {
        // Check if there's a rule blocking this company from booking this room type
        const blocked = this.rules.some(
            r => r.companyName === companyName && r.restrictedRoomType === roomType
        );
        return !blocked;
    }
}

export const policyEngine = new PolicyEngine();

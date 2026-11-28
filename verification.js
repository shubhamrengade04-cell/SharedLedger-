// SharedLedger - Agent ID Verification

function verifyAgentId(agentId) {
    if (!agentId || typeof agentId !== "string") {
        return {
            valid: false,
            message: "Agent ID is required"
        };
    }

    const cleanedId = agentId.trim();

    if (cleanedId.length < 3) {
        return {
            valid: false,
            message: "Invalid Agent ID format"
        };
    }

    return {
        valid: true,
        message: "Agent ID format accepted",
        agentId: cleanedId
    };
}

module.exports = { verifyAgentId };

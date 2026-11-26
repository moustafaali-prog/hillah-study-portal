// access-config.js - Role-based access configuration for Hillah Screen Time Study Portal
// This file loads access-config.json and provides role checking utilities

let ACCESS_CONFIG = {
  portalActive: true,
  roles: {
    supervisor: {
      label: "المشرف",
      passcode: "7391",
      sections: ["fieldguide", "sampling", "parent-card", "parent-form", "protocol", "expert-form", "expert-card", "cvi", "spss", "apps-script", "link-editor", "package"]
    },
    student: {
      label: "الطلبة",
      passcode: "2046",
      sections: ["fieldguide", "sampling", "parent-card", "parent-form"]
    },
    expert: {
      label: "المحكمون",
      passcode: "8153",
      sections: ["protocol", "expert-form", "expert-card"]
    }
  }
};

// Load config from JSON file or use defaults
async function loadAccessConfig() {
  try {
    const response = await fetch('access-config.json');
    if (response.ok) {
      const config = await response.json();
      ACCESS_CONFIG = { ...ACCESS_CONFIG, ...config };
    }
  } catch(e) {
    console.log('Using default access config');
  }
}

// Check if section is allowed for role
function isSectionAllowed(role, section) {
  if (!role || !ACCESS_CONFIG.roles[role]) return false;
  return ACCESS_CONFIG.roles[role].sections.includes(section);
}

// Get role from passcode
function getRoleFromPasscode(passcode) {
  const roles = ACCESS_CONFIG.roles;
  for (const [roleName, roleData] of Object.entries(roles)) {
    if (roleData.passcode === passcode) {
      return roleName;
    }
  }
  return null;
}

// Export for use in other scripts
if (typeof window !== 'undefined') {
  window.ACCESS_CONFIG = ACCESS_CONFIG;
  window.loadAccessConfig = loadAccessConfig;
  window.isSectionAllowed = isSectionAllowed;
  window.getRoleFromPasscode = getRoleFromPasscode;
}
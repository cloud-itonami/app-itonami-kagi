// Generated from the Maker action metadata.
export const actions = {
  "admit-keyset-event": {
    "displayName": "Admit keyset event",
    "parameters": [
      {
        "name": "trustedGenesis",
        "displayName": "Trusted genesis pin",
        "required": true
      },
      {
        "name": "event",
        "displayName": "Event",
        "required": true
      },
      {
        "name": "managementSignatures",
        "displayName": "Management signatures",
        "required": true
      },
      {
        "name": "authorProof",
        "displayName": "Author proof",
        "required": true
      }
    ]
  },
  "check-signing-request": {
    "displayName": "Check signing request",
    "parameters": [
      {
        "name": "permit",
        "displayName": "Permit",
        "required": true
      },
      {
        "name": "delegateSignature",
        "displayName": "Delegate signature",
        "required": true
      }
    ]
  },
  "register-delegate-policy": {
    "displayName": "Register delegate policy",
    "parameters": [
      {
        "name": "policy",
        "displayName": "Policy",
        "required": true
      }
    ]
  },
  "revoke-keyset": {
    "displayName": "Revoke keyset",
    "parameters": [
      {
        "name": "trustedGenesis",
        "displayName": "Trusted genesis pin",
        "required": true
      },
      {
        "name": "event",
        "displayName": "Event",
        "required": true
      },
      {
        "name": "managementSignatures",
        "displayName": "Management signatures",
        "required": true
      },
      {
        "name": "authorProof",
        "displayName": "Author proof",
        "required": true
      }
    ]
  }
} as const;

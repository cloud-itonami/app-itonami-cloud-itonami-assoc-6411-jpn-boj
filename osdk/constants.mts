export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6411-jpn-boj" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bojcentralbankrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6411JpnBo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Bank of Japan Rule Catalog Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Bank of Japan (日本銀行) central-banking rule catalog, governing regulatory instruments, monetary policy decisions, and compliance obligations under ISIC 6411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/boj-central-bank-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryInstrument": "entityId",
  "MonetaryPolicyDecision": "entityId",
  "ComplianceObligation": "entityId",
  "FinancialInstitutionRegistry": "entityId",
  "AuditLedgerEntry": "entityId",
  "PolicyBoardMember": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-instrument": {
    "objectType": "RegulatoryInstrument",
    "primaryKey": "entityId"
  },
  "record-monetary-policy-decision": {
    "objectType": "MonetaryPolicyDecision",
    "primaryKey": "entityId"
  },
  "register-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "update-institution-registry": {
    "objectType": "FinancialInstitutionRegistry",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "appoint-policy-board-member": {
    "objectType": "PolicyBoardMember",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

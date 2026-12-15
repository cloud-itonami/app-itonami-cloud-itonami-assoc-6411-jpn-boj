import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-6411-jpn-boj under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegulatoryInstrument = defineObject({
  apiName: "RegulatoryInstrument",
  displayName: "Regulatory Instrument",
  pluralDisplayName: "Regulatory Instruments",
  description: "A published rule, circular, or directive issued by the Bank of Japan governing financial institutions and market participants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instrumentCode: str(),
    titleJapanese: str(),
    titleRomaji: str(),
    effectiveDate: ts(),
    status: str(),
    isicCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMonetaryPolicyDecision = defineObject({
  apiName: "MonetaryPolicyDecision",
  displayName: "Monetary Policy Decision",
  pluralDisplayName: "Monetary Policy Decisions",
  description: "A decision record from the Bank of Japan Policy Board (政策委員会) regarding interest rates, asset purchases, or other monetary policy actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionDate: ts(),
    policyRateTarget: dbl(),
    unanimousVote: bool(),
    dissentCount: int(),
    minutesReference: str(),
    nextReviewDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance requirement imposed on financial institutions by a Bank of Japan regulatory instrument.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    descriptionJapanese: str(),
    reportingFrequency: str(),
    penaltyTier: int(),
    isActive: bool(),
    lastAuditDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialInstitutionRegistry = defineObject({
  apiName: "FinancialInstitutionRegistry",
  displayName: "Financial Institution Registry Entry",
  pluralDisplayName: "Financial Institution Registry Entrys",
  description: "A registered financial institution subject to Bank of Japan oversight, including banks, securities firms, and payment institutions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionNameJapanese: str(),
    institutionNameRomaji: str(),
    licenseType: str(),
    registrationDate: ts(),
    capitalAmount: dbl(),
    isDesignatedSystemicallyImportant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail record documenting a compliance event, rule change, or policy decision within the BOJ catalog.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    hashDigest: str(),
    chainIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPolicyBoardMember = defineObject({
  apiName: "PolicyBoardMember",
  displayName: "Policy Board Member",
  pluralDisplayName: "Policy Board Members",
  description: "An individual member of the Bank of Japan Policy Board (政策委員会) with voting rights on monetary policy decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNameJapanese: str(),
    memberNameRomaji: str(),
    roleTitle: str(),
    appointmentDate: ts(),
    termEndDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRegulatoryInstrumentImposesObligation = defineLink({
  apiName: "regulatoryInstrumentImposesObligation",
  one: {
    object: objRegulatoryInstrument,
    metadata: {
      apiName: "imposedObligations",
      displayName: "imposedObligations",
      pluralDisplayName: "imposedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "imposingInstrument",
      displayName: "imposingInstrument",
      pluralDisplayName: "imposingInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceObligationAppliesToInstitution = defineLink({
  apiName: "complianceObligationAppliesToInstitution",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "appliesToInstitutions",
      displayName: "appliesToInstitutions",
      pluralDisplayName: "appliesToInstitutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialInstitutionRegistry,
    metadata: {
      apiName: "applicableObligations",
      displayName: "applicableObligations",
      pluralDisplayName: "applicableObligations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMonetaryPolicyDecisionRecordsAudit = defineLink({
  apiName: "monetaryPolicyDecisionRecordsAudit",
  one: {
    object: objMonetaryPolicyDecision,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecision",
      displayName: "recordedDecision",
      pluralDisplayName: "recordedDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyBoardMemberVotesOnDecision = defineLink({
  apiName: "policyBoardMemberVotesOnDecision",
  one: {
    object: objPolicyBoardMember,
    metadata: {
      apiName: "votedDecisions",
      displayName: "votedDecisions",
      pluralDisplayName: "votedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMonetaryPolicyDecision,
    metadata: {
      apiName: "votingMembers",
      displayName: "votingMembers",
      pluralDisplayName: "votingMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryInstrumentTriggersAudit = defineLink({
  apiName: "regulatoryInstrumentTriggersAudit",
  one: {
    object: objRegulatoryInstrument,
    metadata: {
      apiName: "auditTrail",
      displayName: "auditTrail",
      pluralDisplayName: "auditTrail",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "triggeringInstrument",
      displayName: "triggeringInstrument",
      pluralDisplayName: "triggeringInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishRegulatoryInstrument = defineCreateObjectAction({
  objectType: objRegulatoryInstrument,
  apiName: "publish-regulatory-instrument",
  displayName: "Publish Regulatory Instrument",
  description: "Publishes a new BOJ regulatory instrument and creates the associated audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instrumentCode: reqStr(),
    titleJapanese: reqStr(),
    titleRomaji: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMonetaryPolicyDecision = defineCreateObjectAction({
  objectType: objMonetaryPolicyDecision,
  apiName: "record-monetary-policy-decision",
  displayName: "Record Monetary Policy Decision",
  description: "Records a Policy Board decision including vote tally, rate target, and minutes reference.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionDate: reqTs(),
    policyRateTarget: reqDbl(),
    unanimousVote: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "register-compliance-obligation",
  displayName: "Register Compliance Obligation",
  description: "Creates a new compliance obligation linked to a regulatory instrument with reporting frequency and penalty tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    descriptionJapanese: reqStr(),
    reportingFrequency: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateInstitutionRegistry = defineCreateObjectAction({
  objectType: objFinancialInstitutionRegistry,
  apiName: "update-institution-registry",
  displayName: "Update Institution Registry",
  description: "Updates capital amount, license status, or systemic importance designation for a registered financial institution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionNameJapanese: reqStr(),
    institutionNameRomaji: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, hash-chained entry to the audit ledger for traceability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppointPolicyBoardMember = defineCreateObjectAction({
  objectType: objPolicyBoardMember,
  apiName: "appoint-policy-board-member",
  displayName: "Appoint Policy Board Member",
  description: "Registers a new Policy Board member with role, appointment date, and term end date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNameJapanese: reqStr(),
    memberNameRomaji: reqStr(),
    roleTitle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

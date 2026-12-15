export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2826" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-282-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.textileapparelleathermachineryplantoperatio" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2826" as const;
export const ONTOLOGY_DISPLAY_NAME = "TexMach Plant Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating back-office plant operations of a textile, apparel and leather production-machinery manufacturing facility, covering production batches, equipment maintenance, safety concern" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/textile-apparel-leather-machinery-plant-operatio-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionBatch": "batchId",
  "EquipmentMaintenanceRecord": "maintenanceId",
  "SafetyConcern": "concernId",
  "ShipmentOrder": "shipmentId",
  "PlantOperator": "operatorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "open-production-batch": {
    "objectType": "ProductionBatch",
    "primaryKey": "batchId"
  },
  "schedule-equipment-maintenance": {
    "objectType": "EquipmentMaintenanceRecord",
    "primaryKey": "maintenanceId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "dispatch-shipment-order": {
    "objectType": "ShipmentOrder",
    "primaryKey": "shipmentId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;

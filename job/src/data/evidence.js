// src/data/evidence.js

export const evidenceData = [
  {
    id: "1",
    name: "Fire Safety Certificate",
    type: "Certificate",
    status: "Valid",
    expiryDate: "2025-12-31",
    lastUpdated: "2024-12-01",
    versions: [
      {
        id: "v1",
        uploadedAt: "2023-01-10",
        uploadedBy: "Admin",
        notes: "Initial upload",
        fileSize: "1.2 MB"
      },
      {
        id: "v2",
        uploadedAt: "2024-12-01",
        uploadedBy: "Manager",
        notes: "Renewed certificate",
        fileSize: "1.1 MB"
      }
    ]
  },
  {
    id: "2",
    name: "Trade License",
    type: "License",
    status: "Expired",
    expiryDate: "2024-06-30",
    lastUpdated: "2023-06-15",
    versions: [
      {
        id: "v1",
        uploadedAt: "2022-06-15",
        uploadedBy: "Admin",
        notes: "Initial upload",
        fileSize: "900 KB"
      }
    ]
  },
  {
    id: "3",
    name: "Factory Audit Report",
    type: "Audit",
    status: "Expiring Soon",
    expiryDate: "2025-02-15",
    lastUpdated: "2024-08-20",
    versions: [
      {
        id: "v1",
        uploadedAt: "2024-08-20",
        uploadedBy: "Auditor",
        notes: "Audit completed",
        fileSize: "2.4 MB"
      }
    ]
  }
];

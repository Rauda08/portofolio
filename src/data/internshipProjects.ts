export interface InternshipProject {
  id: string
  title: string
  image: string
  document: string
  summary: string
  scope: { title: string; items: string[]; description?: string }[]
}
// Descriptions supplied by the portfolio owner; documented scope from the BRD covers.
export const internshipProjects: InternshipProject[] = [
  {
    id: "land-apps",
    image: "/images/gallery/internship/landapps.png",
    title: "Land Management System",
    document: "BRD Modul Sertifikasi & Perizinan Land Apps",
    summary:
      "An internal web platform that digitizes land management through Certification and Permit modules. It supports submissions, approvals, document management, and progress tracking.",
    scope: [
      {
        title: "Certification Module",
        items: [
          "HGB Induk",
          "Pemecahan / Pemisahan Sertifikat",
          "Penggabungan Sertifikat",
          "Perpanjangan / Pembaruan Sertifikat",
          "Balik Nama",
          "PPAT / Pelepasan Hak",
          "Penghapusan Hak",
        ],
      },
      {
        title: "Permit Module",
        items: [
          "Perizinan Induk Reskom",
          "Perizinan Induk Industri",
          "Perizinan Reguler Reskom",
          "Perizinan Reguler Industri",
          "Perizinan Highrise",
          "Perizinan External / Tenant",
        ],
        description:
          "The Permit Management module covers 6 permit categories and 52 permit submodules, with configurable document requirements and centralized process monitoring.",
      },
    ],
  },
  {
    id: "warehouse",
    image: "/images/gallery/internship/warehouse.png",
    title: "Warehouse",
    document: "BRD Warehouse Apps",
    summary:
      "A web-based warehouse management system designed to digitalize material requests, receiving, issuance, usage, and returns, particularly for Civil and Public Street Lighting (PJU) operations. The system aims to integrate warehouse transactions, enable real-time stock monitoring, track material movements, and support accurate, structured, and traceable inventory reporting.",
    scope: [
      {
        title: "Documented scope",
        items: [
          "Master Data Barang",
          "Permintaan Barang",
          "Input Barang",
          "Monitoring Pemakaian dan Pengembalian Barang",
        ],
      },
    ],
  },
]

export interface InternshipProject {
  id: string
  title: string
  image: string
  document: string
  summary: string
  scope: string[]
}
// Descriptions supplied by the portfolio owner; documented scope from the BRD covers.
export const internshipProjects: InternshipProject[] = [
  {
    id: "land-apps",
    image: "/images/gallery/internship/landapps.png",
    title: "Land Management System",
    document: "BRD Modul Sertifikasi Land Apps",
    summary:
      "A web-based platform designed to digitalize and integrate the company's land management processes, covering land acquisition, certification applications, permits, document custody, survey data, and cross-departmental approval workflows. The system aims to streamline request monitoring, improve data accuracy, and centralize land-related operations within a single platform.",
    scope: [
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
    id: "warehouse",
    image: "/images/gallery/internship/warehouse.png",
    title: "Warehouse",
    document: "BRD Warehouse Apps",
    summary:
      "A web-based warehouse management system designed to digitalize material requests, receiving, issuance, usage, and returns, particularly for Civil and Public Street Lighting (PJU) operations. The system aims to integrate warehouse transactions, enable real-time stock monitoring, track material movements, and support accurate, structured, and traceable inventory reporting.",
    scope: [
      "Master Data Barang",
      "Permintaan Barang",
      "Input Barang",
      "Monitoring Pemakaian dan Pengembalian Barang",
    ],
  },
]

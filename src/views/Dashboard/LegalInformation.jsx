import React, { useState } from "react";
import { motion as Motion } from "framer-motion";
import "../../views/Home/LawDashboardExact.css";

const topicsData = [
  {
  id: 1,
  category: "Civil",
  title: "Consumer Rights",
  subtitle: "Know your rights when buying goods & services",
  img: "/legal1.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Consumer Protection Act, 2019",
        "Legal Metrology Act, 2009"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to Safety",
        "Right to Information",
        "Right to Choose",
        "Right to Redressal"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Keep bill and proof of purchase",
        "Contact seller/customer care first",
        "File complaint on consumerhelpline.gov.in",
        "Approach Consumer Court if unresolved"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "District Consumer Disputes Redressal Commission",
        "National Consumer Helpline (1800-11-4000)"
      ]
    },
    {
      title: "🌐 Useful Links",
      content: [
        "https://consumerhelpline.gov.in",
        "https://ncdrc.nic.in"
      ]
    }
  ]
},
  
  {
  id: 2,
  category: "Civil",
  title: "Contract Law",
  subtitle: "Agreements, breach & enforcement",
  img: "/legal3.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Indian Contract Act, 1872"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to enforce agreement",
        "Right to compensation for breach"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Review contract terms",
        "Send legal notice",
        "File suit for breach of contract"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Civil Court"
      ]
    }
  ]
},
{
  id: 3,
  category: "Civil",
  title: "Tenant Rights",
  subtitle: "Rent, eviction & agreements",
  img: "/legal4.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Rent Control Act (State-wise)"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Protection from illegal eviction",
        "Right to fair rent",
        "Right to proper notice"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Check rental agreement",
        "File complaint in rent authority",
        "Approach court if needed"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Rent Tribunal",
        "Civil Court"
      ]
    }
  ]
},{
  id: 4,
  category: "Criminal",
  title: "FIR & Police Complaint",
  subtitle: "How to file FIR and your rights",
  img: "/legal5.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Criminal Procedure Code (CrPC) Section 154",
        "Indian Penal Code (IPC)"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to file FIR at any police station",
        "Right to receive a free copy of FIR",
        "Right to legal representation"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Go to nearest police station",
        "Provide details of incident",
        "Ensure FIR is registered",
        "Take FIR copy for record"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Local Police Station",
        "Judicial Magistrate"
      ]
    }
  ]
},{
  id: 5,
  category: "Criminal",
  title: "Arrest Rights",
  subtitle: "Know your rights during arrest",
  img: "/legal6.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "CrPC Section 41",
        "Article 22 of Indian Constitution"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to know reason for arrest",
        "Right to remain silent",
        "Right to inform family or lawyer",
        "Right to medical examination"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Ask reason for arrest",
        "Contact lawyer immediately",
        "Do not sign documents without understanding",
        "Stay calm and cooperate"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Police Officer",
        "Magistrate Court"
      ]
    }
  ]
},
{
  id: 6,
  category: "Criminal",
  title: "Bail Process",
  subtitle: "How to apply for bail in India",
  img: "/legal7.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "CrPC Section 436 (Bailable Offences)",
        "CrPC Section 437 (Non-Bailable Offences)"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to apply for bail",
        "Right to legal representation",
        "Right to fair hearing"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Hire a lawyer",
        "Submit bail application",
        "Attend court hearing",
        "Provide surety if required"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Magistrate Court",
        "Sessions Court"
      ]
    }
  ]
},{
  id: 7,
  category: "Criminal",
  title: "Cyber Crime",
  subtitle: "Online fraud & digital crime reporting",
  img: "/legal8.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Information Technology Act, 2000",
        "IPC Sections related to fraud"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to report online fraud",
        "Right to protection of personal data",
        "Right to file complaint online"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Report at cybercrime.gov.in",
        "Block bank transactions immediately",
        "Save evidence (screenshots, messages)",
        "File FIR if needed"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Cyber Crime Cell",
        "Local Police Station"
      ]
    }
  ]
},{
  id: 8,
  category: "Family",
  title: "Divorce Law",
  subtitle: "Marriage dissolution & legal separation",
  img: "/legal9.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Hindu Marriage Act, 1955",
        "Special Marriage Act, 1954"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to file for divorce",
        "Right to maintenance (alimony)",
        "Right to child custody"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Consult a lawyer",
        "File divorce petition in family court",
        "Attend mediation (if required)",
        "Court hearing & final decree"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Family Court",
        "District Court"
      ]
    }
  ]
},{
  id: 9,
  category: "Family",
  title: "Child Custody",
  subtitle: "Rights of parents & child welfare",
  img: "/legal10.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Hindu Minority and Guardianship Act, 1956",
        "Guardians and Wards Act, 1890"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Best interest of child is priority",
        "Right to visitation",
        "Right to guardianship"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "File custody petition in family court",
        "Present child welfare evidence",
        "Attend court hearings",
        "Follow court order"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Family Court"
      ]
    }
  ]
},{
  id: 10,
  category: "Family",
  title: "Marriage Laws",
  subtitle: "Legal requirements & registration",
  img: "/legal11.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Hindu Marriage Act, 1955",
        "Special Marriage Act, 1954"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to legal marriage",
        "Right to register marriage",
        "Protection from forced marriage"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Submit marriage application",
        "Provide identity & age proof",
        "Complete registration process",
        "Obtain marriage certificate"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Marriage Registrar Office"
      ]
    }
  ]
},
{
  id: 11,
  category: "Family",
  title: "Domestic Violence",
  subtitle: "Protection from abuse & harassment",
  img: "/legal12.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Protection of Women from Domestic Violence Act, 2005"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to protection from abuse",
        "Right to residence",
        "Right to compensation"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Report to police or protection officer",
        "File complaint in court",
        "Seek protection order",
        "Get legal support"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Protection Officer",
        "Magistrate Court",
        "Police"
      ]
    }
  ]
},{
  id: 12,
  category: "Property",
  title: "Property Registration",
  subtitle: "Legal process of registering property",
  img: "/legal13.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Registration Act, 1908",
        "Transfer of Property Act, 1882"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to legal ownership",
        "Right to register property",
        "Protection from fraudulent sales"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Verify property documents",
        "Pay stamp duty",
        "Visit sub-registrar office",
        "Complete registration process"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Sub-Registrar Office",
        "Local Municipal Authority"
      ]
    }
  ]
},{
  id: 13,
  category: "Property",
  title: "Property Sale & Purchase",
  subtitle: "Buying and selling property legally",
  img: "/legal14.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Transfer of Property Act, 1882",
        "Indian Contract Act, 1872"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to clear ownership title",
        "Right to verify documents",
        "Right to fair transaction"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Verify title deed",
        "Check encumbrance certificate",
        "Sign sale agreement",
        "Register property legally"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Sub-Registrar Office"
      ]
    }
  ]
},
{
  id: 14,
  category: "Property",
  title: "Property Disputes",
  subtitle: "Ownership conflicts & legal resolution",
  img: "/legal15.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Civil Procedure Code (CPC)",
        "Transfer of Property Act, 1882"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to claim ownership",
        "Right to legal protection",
        "Right to file civil suit"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Collect ownership documents",
        "Consult a lawyer",
        "File case in civil court",
        "Attend court proceedings"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Civil Court",
        "District Court"
      ]
    }
  ]
},{
  id: 15,
  category: "Property",
  title: "Rental & Lease Agreements",
  subtitle: "Legal agreements between landlord & tenant",
  img: "/legal16.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Rent Control Act (State-specific)"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to fair rent",
        "Right to agreement terms",
        "Protection from illegal eviction"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Draft rental agreement",
        "Include terms & conditions",
        "Register agreement if required",
        "Follow legal eviction process"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Rent Authority",
        "Civil Court"
      ]
    }
  ]
},{
  id: 16,
  category: "Corporate",
  title: "Company Registration",
  subtitle: "How to legally register a company in India",
  img: "/legal17.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Companies Act, 2013",
        "Limited Liability Partnership Act, 2008"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to start a business legally",
        "Right to choose company structure (Pvt Ltd, LLP, etc.)",
        "Right to limited liability protection"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Choose company name",
        "Apply for DSC & DIN",
        "File incorporation documents",
        "Get Certificate of Incorporation"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Ministry of Corporate Affairs (MCA)",
        "Registrar of Companies (ROC)"
      ]
    }
  ]
},{
  id: 17,
  category: "Corporate",
  title: "Corporate Compliance",
  subtitle: "Legal requirements for running a company",
  img: "/legal18.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Companies Act, 2013",
        "Income Tax Act, 1961"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to operate legally",
        "Right to file returns and disclosures",
        "Right to avoid penalties by compliance"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "File annual returns",
        "Maintain company records",
        "Conduct board meetings",
        "Comply with tax regulations"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Registrar of Companies (ROC)",
        "Income Tax Department"
      ]
    }
  ]
},{
  id: 18,
  category: "Corporate",
  title: "Business Contracts",
  subtitle: "Legal agreements in business operations",
  img: "/legal19.png",
  sections: [
    {
      title: "📜 Laws",
      content: [
        "Indian Contract Act, 1872"
      ]
    },
    {
      title: "🧠 Your Rights",
      content: [
        "Right to enforce agreements",
        "Right to compensation for breach",
        "Right to fair terms in contract"
      ]
    },
    {
      title: "🪜 Steps to Take",
      content: [
        "Draft contract terms clearly",
        "Review conditions carefully",
        "Sign agreement legally",
        "Take legal action if breached"
      ]
    },
    {
      title: "📍 Authority",
      content: [
        "Civil Court",
        "Arbitration Tribunal"
      ]
    }
  ]
},

];

export default function LegalInformation() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const [openSection, setOpenSection] = useState(null);

  const categories = ["All", "Civil", "Criminal", "Family", "Property", "Corporate"];

  const filtered = topicsData.filter(t =>
    (filter === "All" || t.category === filter) &&
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ minHeight: "100vh" }}>

        {/* 🔥 HERO */}
        <div className="top-hero">
          <div className="top-hero-inner">
            <div className="top-hero-title">LEGAL INFORMATION</div>

            {/* CTA */}
            <a href="/user/chatbot" className="hero-btn">
              Ask Legal Question →
            </a>
          </div>
        </div>

        <div style={{ padding: 28 }}>

          {/* 🔍 SEARCH */}
          <input
            placeholder="Search laws... (e.g. FIR, divorce, rent)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-bar"
          />

          {/* 🎯 FILTER */}
          <div className="filter-row">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter-btn ${filter === cat ? "active" : ""}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 📚 GRID */}
          <div className="attorney-grid">
            {filtered.map(t => (
              <Motion.div
                key={t.id}
                className="attorney-card"
                whileHover={{ scale: 1.04 }}
                onClick={() => setSelected(t)}
              >
                <div
                  className="attorney-photo-wrap"
                  style={{
                    backgroundImage: `url(${t.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                />

                <div className="attorney-meta">
                  <div className="attorney-name">{t.title}</div>
                  <div className="attorney-role">{t.subtitle}</div>
                </div>
              </Motion.div>
            ))}
          </div>

          {/* 🧠 MODAL */}
          {selected && (
  <div className="modal-overlay" onClick={() => setSelected(null)}>
    <div className="modal-box" onClick={(e) => e.stopPropagation()}>

      <h2>{selected.title}</h2>
      <p style={{ color: "#666" }}>{selected.subtitle}</p>

      {selected.sections.map((sec, index) => (
        <div key={index} className="accordion-item">

          {/* HEADER */}
          <div
            className="accordion-header"
            onClick={() =>
              setOpenSection(openSection === index ? null : index)
            }
          >
            <span>{sec.title}</span>
            <span>{openSection === index ? "▲" : "▼"}</span>
          </div>

          {/* CONTENT */}
          {openSection === index && (
            <div className="accordion-content">
              <ul>
                {sec.content.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

        </div>
      ))}

      <button
  className="modal-close-icon"
  onClick={() => setSelected(null)}
>
  ✕
</button>

    </div>
  </div>
)}

        </div>
    </div>
  );
}
import React, { useState, useEffect } from "react";
import "./chatbot.css";
import LabReportAnalyzer from "./LabReportAnalyzer";

// Enable only after developer completes backend integration.
const DEMO_MODE = true;

const API_URL = "http://127.0.0.1:5000";

const createId = () =>
  globalThis.crypto?.randomUUID?.() ||
  `${Date.now()}-${Math.random()}`;

function Chatbot({ onAddMedicines }) {
  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hello! 👋 Welcome to Healix. I am your personal healthcare assistant. How can I help you today?"
    }
  ]);

  const [step, setStep] = useState("main");
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const [prescriptionFile, setPrescriptionFile] =
    useState(null);

  const [previewUrl, setPreviewUrl] = useState("");
  const [medicines, setMedicines] = useState([]);

  const [isAnalyzing, setIsAnalyzing] =
    useState(false);

  const [analysisCompleted, setAnalysisCompleted] =
    useState(false);

  const [error, setError] = useState("");
  const [termsAccepted, setTermsAccepted] =
    useState(false);

  const [manualName, setManualName] = useState("");
  const [manualStrength, setManualStrength] =
    useState("");

  const [service, setService] = useState("");
  const [bookingMessage, setBookingMessage] =
    useState("");

  const options = {
    main: [
      "Healthcare Services",
      "Prescription Upload",
      "Lab Report Analyzer",
      "Other Information"
    ],

    services: [
      "Tele Consultation",
      "Book Lab Test",
      "Ambulance Services",
      "Wellness Services",
      "Main Menu"
    ],

    tele: [
      "General Physician",
      "Specialist",
      "Main Menu"
    ],

    specialties: [
      "Cardiologist",
      "Dermatologist",
      "Dentist",
      "Gynecologist",
      "Neurologist",
      "ENT Specialist",
      "Orthopedic",
      "Pediatrician",
      "Main Menu"
    ],

    lab: [
      "Home Sample Collection",
      "Clinic Visit",
      "Main Menu"
    ],

    wellness: [
      "Yoga",
      "Zumba",
      "Nutrition Consultation",
      "Main Menu"
    ],

    ambulance: [
      "Emergency",
      "Non-Emergency",
      "Main Menu"
    ],

    other: [
      "About Healix",
      "Contact Details",
      "Help",
      "Main Menu"
    ],

    prescription: ["Main Menu"],
    labReport: ["Main Menu"],

    completed: [
      "Book Another Service",
      "Main Menu"
    ],

    details: ["Main Menu"]
  };

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const addMessage = (type, text) => {
    setMessages((previous) => [
      ...previous,
      { type, text }
    ]);
  };

  const resetPrescription = () => {
    setPrescriptionFile(null);
    setPreviewUrl("");
    setMedicines([]);
    setAnalysisCompleted(false);
    setError("");
    setTermsAccepted(false);
    setBookingMessage("");
    setManualName("");
    setManualStrength("");
  };

  const selectService = (name) => {
    setService(name);
    setStep("details");

    addMessage(
      "bot",
      `You selected ${name}. Please enter your preferred location, date and time.`
    );
  };

  const handleOption = (option) => {
    if (isAnalyzing || isThinking) return;

    addMessage("user", option);

    switch (option) {
      case "Main Menu":
        setStep("main");
        addMessage(
          "bot",
          "How can I assist you today?"
        );
        break;

      case "Healthcare Services":
      case "Book Another Service":
        setStep("services");
        addMessage(
          "bot",
          "Please select a healthcare service."
        );
        break;
        case "Lab Report Analyzer":
  setStep("labReport");

  addMessage(
    "bot",
    "Please upload your lab report to get AI-assisted health insights."
  );

  break;

      case "Prescription Upload":
        resetPrescription();
        setStep("prescription");
        addMessage(
          "bot",
          "Please upload your prescription image."
        );
        break;

      case "Tele Consultation":
        setStep("tele");
        addMessage(
          "bot",
          "Choose your preferred consultation."
        );
        break;

      case "Specialist":
        setStep("specialties");
        addMessage(
          "bot",
          "Please select a specialist."
        );
        break;

      case "General Physician":
        selectService(option);
        break;

      case "Book Lab Test":
        setStep("lab");
        addMessage(
          "bot",
          "Choose your lab test booking method."
        );
        break;

      case "Home Sample Collection":
      case "Clinic Visit":
        selectService(option);
        break;

      case "Ambulance Services":
        setStep("ambulance");
        addMessage(
          "bot",
          "Choose the ambulance service you require."
        );
        break;

      case "Emergency":
        setStep("completed");
        addMessage(
          "bot",
          "For an immediate medical emergency, contact your local emergency services. This chatbot cannot dispatch an ambulance."
        );
        break;

      case "Non-Emergency":
        selectService("Non-Emergency Ambulance");
        break;

      case "Wellness Services":
        setStep("wellness");
        addMessage(
          "bot",
          "Choose your preferred wellness service."
        );
        break;

      case "Other Information":
        setStep("other");
        addMessage(
          "bot",
          "What would you like to know?"
        );
        break;

      case "About Healix":
        setStep("completed");
        addMessage(
          "bot",
          "Healix is a healthcare platform designed to connect users with healthcare services."
        );
        break;

      case "Contact Details":
        setStep("completed");
        addMessage(
          "bot",
          "Please contact the Healix support team through the official website."
        );
        break;

      case "Help":
        setStep("completed");
        addMessage(
          "bot",
          "You can access healthcare services, upload prescriptions and prepare medicine requests using this assistant."
        );
        break;

      default:
        if (
          options.specialties.includes(option) ||
          options.wellness.includes(option)
        ) {
          selectService(option);
        }
    }
  };

  // PRESCRIPTION UPLOAD

  const handlePrescriptionUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file || isAnalyzing) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please upload JPG, PNG or WEBP.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be below 5 MB.");
      event.target.value = "";
      return;
    }

    resetPrescription();

    setPrescriptionFile(file);
    setPreviewUrl(URL.createObjectURL(file));

    event.target.value = "";
  };

  // DEMO DATA - NOT EXTRACTED FROM IMAGE

  const getDemoMedicines = () => [
    {
      id: createId(),
      name: "Amoxicillin",
      strength: "500 mg",
      quantity: "",
      price: 9
    },
    {
      id: createId(),
      name: "Paracetamol",
      strength: "650 mg",
      quantity: "",
      price: 3
    },
    {
      id: createId(),
      name: "Cetirizine",
      strength: "10 mg",
      quantity: "",
      price: 2
    }
  ];

  // PRESCRIPTION ANALYZER

  const analyzePrescription = async () => {
    if (!prescriptionFile || isAnalyzing) return;

    setIsAnalyzing(true);
    setError("");
    setMedicines([]);
    setAnalysisCompleted(false);
    setTermsAccepted(false);
    setBookingMessage("");

    try {
      let results = [];

      if (DEMO_MODE) {
        await new Promise((resolve) =>
          setTimeout(resolve, 1500)
        );

        results = getDemoMedicines();
      } else {
        const formData = new FormData();

        formData.append(
          "prescription",
          prescriptionFile
        );

        const response = await fetch(
          `${API_URL}/api/prescription/analyze`,
          {
            method: "POST",
            body: formData
          }
        );

        if (!response.ok) {
          throw new Error(
            "Prescription analysis failed."
          );
        }

        const data = await response.json();

        if (!Array.isArray(data.medicines)) {
          throw new Error(
            "Invalid medicine response."
          );
        }

        results = data.medicines;
      }

      const seen = new Set();

      const cleanedMedicines = results
        .map((medicine) => {
          const name = String(
            medicine.name || ""
          ).trim();

          const strength = String(
            medicine.strength || ""
          ).trim();

          return {
            id: createId(),
            name,
            strength,
            quantity: "",
            price:
              typeof medicine.price === "number" &&
              Number.isFinite(medicine.price) &&
              medicine.price >= 0
                ? medicine.price
                : null
          };
        })
        .filter((medicine) => {
          if (!medicine.name) return false;

          if (
            medicine.name.toLowerCase() ===
            "unclear"
          ) {
            return false;
          }

          const key =
            `${medicine.name} ${medicine.strength}`
              .toLowerCase()
              .replace(/\s+/g, " ")
              .trim();

          if (seen.has(key)) return false;

          seen.add(key);
          return true;
        });

      setMedicines(cleanedMedicines);
      setAnalysisCompleted(true);

      if (DEMO_MODE) {
        addMessage(
          "bot",
          "medicine list is ready. These sample medicines are not extracted from your uploaded image."
        );
      } else {
        addMessage(
          "bot",
          "Analysis completed. Please verify every medicine against your original prescription."
        );
      }

      if (cleanedMedicines.length === 0) {
        setError(
          "No readable medicines found. Please add entries manually."
        );
      }
    } catch (err) {
      setError(
        err.message ||
          "Unable to analyze prescription."
      );

      setAnalysisCompleted(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // EDIT MEDICINES

  const updateMedicine = (id, field, value) => {
    setMedicines((previous) =>
      previous.map((medicine) =>
        medicine.id === id
          ? {
              ...medicine,
              [field]: value,
              ...(field === "name" ||
              field === "strength"
                ? { price: null }
                : {})
            }
          : medicine
      )
    );

    setTermsAccepted(false);
    setBookingMessage("");
  };

  const changeQuantity = (id, change) => {
    setMedicines((previous) =>
      previous.map((medicine) =>
        medicine.id === id
          ? {
              ...medicine,
              quantity: String(
                Math.max(
                  1,
                  Number(medicine.quantity || 0) +
                    change
                )
              )
            }
          : medicine
      )
    );

    setTermsAccepted(false);
    setBookingMessage("");
  };

  const removeMedicine = (id) => {
    setMedicines((previous) =>
      previous.filter(
        (medicine) => medicine.id !== id
      )
    );

    setTermsAccepted(false);
    setBookingMessage("");
  };

  const addManualMedicine = () => {
    const name = manualName.trim();
    const strength = manualStrength.trim();

    if (!name || !strength) {
      setBookingMessage(
        "Please enter medicine name and strength."
      );
      return;
    }

    const exists = medicines.some(
      (medicine) =>
        medicine.name.toLowerCase() ===
          name.toLowerCase() &&
        medicine.strength.toLowerCase() ===
          strength.toLowerCase()
    );

    if (exists) {
      setBookingMessage(
        "This medicine is already in the list."
      );
      return;
    }

    setMedicines((previous) => [
      ...previous,
      {
        id: createId(),
        name,
        strength,
        quantity: "",
        price: null
      }
    ]);

    setManualName("");
    setManualStrength("");
    setTermsAccepted(false);
    setBookingMessage("");
  };

  // TOTAL PRICE

  const totalPrice = medicines.reduce(
    (total, medicine) =>
      total +
      (medicine.price || 0) *
        (Number(medicine.quantity) || 0),
    0
  );

  // MEDICINE CART

  const bookAllMedicines = () => {
    if (!termsAccepted) {
      setBookingMessage(
        "Please accept the Terms & Conditions."
      );
      return;
    }

    if (medicines.length === 0) {
      setBookingMessage(
        "Please accept the Terms & conditions."
      );
      return;
    }
    if (medicines.length===0) {
      setBookingMessage("No medicines added.")
      return;
    }
    const invalid = medicines.some(
      (medicine) =>
        !medicine.name.trim() ||
        !medicine.strength.trim() ||
        medicine.name.trim().toLowerCase() === "unclear" ||
        medicine.strength.trim().toLowerCase() === "unclear" ||
        !Number.isInteger(
          Number(medicine.quantity)
        ) ||
        Number(medicine.quantity) <= 0
    );

    if (invalid) {
      setBookingMessage(
        "Please verify medicine details and enter valid quantities."
      );
      return;
    }

    const selectedMedicines = medicines.map(
      (medicine) => ({
        ...medicine,
        quantity: Number(medicine.quantity),
        demo: DEMO_MODE,
        status: "Pending Pharmacist Verification"
      })
    );

    if (typeof onAddMedicines !=="function") {
      setBookingMessage("Medicine cart is not connected.");
        return
    }
     onAddMedicines(selectedMedicines);
     setTermsAccepted(false);
     setBookkingMessage("");
     setIsOpen(false);
     resetPrescription();
     setStep("main");

     addMessage(
      "bot",
      "Medicines added to your cart for review."
     );
    

    addMessage(
      "bot",
      "Your medicine request has been prepared. Pharmacist verification is required before an actual order."
    );

    setTermsAccepted(false);
  };

  // CHAT MESSAGE

  const sendMessage = async () => {
    const userText = input.trim();

    if (!userText || isThinking || isAnalyzing) {
      return;
    }

    addMessage("user", userText);
    setInput("");

    if (step === "details") {
      addMessage(
        "bot",
        `Your ${service} request has been prepared with the following details: ${userText}. submit your request.`
      );

      setStep("completed");
      return;
    }

    if (DEMO_MODE) {
      addMessage(
        "bot",
        "You are currently using Healix's  assistant. Please select a healthcare service from the menu. Live AI responses will be available after backend integration."
      );

      return;
    }

    setIsThinking(true);

    try {
      const response = await fetch(
        `${API_URL}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userText
          })
        }
      );

      if (!response.ok) {
        throw new Error("AI connection failed.");
      }

      const data = await response.json();

      addMessage(
        "bot",
        data.reply || "No response received."
      );
    } catch {
      addMessage(
        "bot",
        "Unable to connect to Healix AI. Please try again later."
      );
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      {/* FLOATING CHATBOT BUTTON */}

      <button
        className="zc-floating-button"
        onClick={() =>
          setIsOpen((previous) => !previous)
        }
        aria-label="Toggle Healix assistant"
        aria-expanded={isOpen}
      >
        {isOpen ? (
          "X"
        ) : (
          <img
          src="/zorocare-logo-png.jpeg"
          alt="Healix"
          className="zc-launcher-logo"
          />

        )}
      </button>

      {!isOpen && (
        <div className="zc-floating-label">
          Ask Healix AI
        </div>
      )}

      {/* CHATBOT POPUP */}

      <div
        className="zc-floating-panel"
        style={{
          display: isOpen ? "flex" : "none"
        }}
      >
        <div className="zoro-chat">

          {/* HEADER */}

          <div className="chat-header">
            <div className="bot-icon">
              🤖
            </div>

            <div className="header-info">
              <h2>Healix AI Assistant</h2>
              <p>
                Your Personal Healthcare Assistant
              </p>
            </div>

            <span className="online-status">
              {DEMO_MODE ? "● Healix" : "● AI"}
            </span>

            <button
              className="chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ✕
            </button>
          </div>

          {/* CHAT BODY */}

          <div className="chat-body">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`message ${message.type}`}
              >
                {message.type === "bot" && (
                  <span className="message-icon">
                    🤖
                  </span>
                )}

                <p>{message.text}</p>
              </div>
            ))}

            {isThinking && (
              <div className="message bot">
                <span>🤖</span>
                <p>Healix AI is thinking...</p>
              </div>
            )}
            {/* LAB REPORT ANALYZER SECTION */}

{step === "labReport" && (
  <LabReportAnalyzer
    onConsult={() => {
      handleOption("Tele Consultation");
    }}
  />
)}

            {/* PRESCRIPTION SECTION */}

            {step === "prescription" && (
              <div className="prescription-upload">

                <div className="upload-heading">
                  <span className="upload-icon">
                    📄
                  </span>

                  <div>
                    <h3>Prescription Analyzer</h3>
                    <p>
                      Upload your prescription image
                    </p>
                  </div>
                </div>

                {DEMO_MODE && (
                  <p className="warning">
                     This preview uses sample medicine data. please upload a test 
                    prescription to explore the service.
                  </p>
                )}

                <label className="upload-box">
                  <span className="cloud-icon">
                    ☁️
                  </span>

                  <strong>
                    Choose Prescription Image
                  </strong>

                  <small>
                    JPG, PNG, WEBP • Max 5 MB
                  </small>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={
                      handlePrescriptionUpload
                    }
                    disabled={isAnalyzing}
                  />
                </label>

                {previewUrl && (
                  <div className="prescription-preview">
                    <h4>Uploaded Prescription</h4>

                    <div className="preview-image-container">
                      <img
                        src={previewUrl}
                        alt="Uploaded prescription"
                      />
                    </div>

                    <p className="file-name">
                      📎 {prescriptionFile?.name}
                    </p>

                    <button
                      className="analyze-button"
                      onClick={analyzePrescription}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing
                        ? "Processing..."
                        : "🔍 Analyze Prescription"}
                    </button>
                  </div>
                )}

                {isAnalyzing && (
                  <div className="analysis-loading">
                    <p>
                      ⏳ Processing prescription...
                    </p>
                  </div>
                )}

                {error && (
                  <div className="upload-status error">
                    ⚠️ {error}
                  </div>
                )}

                {analysisCompleted && (
                  <div className="medicine-results">

                    <div className="results-header">
                      <h3>
                        💊 {DEMO_MODE
                          ? "Sample Medicines"
                          : "Detected Medicines"}
                      </h3>

                      <span className="results-count">
                        {medicines.length} Items
                      </span>
                    </div>

                    <p className="results-subtitle">
                      {DEMO_MODE
                        ? "prescription data only. Not extracted from your prescription."
                        : "Verify all entries against the original prescription."}
                    </p>

                    {medicines.map((medicine) => (
                      <div
                        className="medicine-card pro-card"
                        key={medicine.id}
                      >
                        <div className="med-top">

                          <div className="med-icon">
                            💊
                          </div>

                          <div className="med-info">

                            <input
                              type="text"
                              className="med-name-input"
                              aria-label="Medicine name"
                              value={medicine.name}
                              onChange={(event) =>
                                updateMedicine(
                                  medicine.id,
                                  "name",
                                  event.target.value
                                )
                              }
                            />

                            <input
                              type="text"
                              className="med-strength-input"
                              aria-label="Medicine strength"
                              value={medicine.strength}
                              onChange={(event) =>
                                updateMedicine(
                                  medicine.id,
                                  "strength",
                                  event.target.value
                                )
                              }
                            />

                          </div>

                          <button
                            className="med-remove"
                            aria-label="Remove medicine"
                            onClick={() =>
                              removeMedicine(
                                medicine.id
                              )
                            }
                          >
                            ✕
                          </button>

                        </div>

                        <div className="qty-row">

                          <label>Quantity</label>

                          <div className="qty-control">

                            <button
                              onClick={() =>
                                changeQuantity(
                                  medicine.id,
                                  -1
                                )
                              }
                            >
                              −
                            </button>

                            <input
                              type="number"
                              min="1"
                              step="1"
                              placeholder="Qty"
                              aria-label="Quantity"
                              value={
                                medicine.quantity
                              }
                              onChange={(event) => {
                                if (
                                  /^\d*$/.test(
                                    event.target.value
                                  )
                                ) {
                                  updateMedicine(
                                    medicine.id,
                                    "quantity",
                                    event.target.value
                                  );
                                }
                              }}
                            />

                            <button
                              onClick={() =>
                                changeQuantity(
                                  medicine.id,
                                  1
                                )
                              }
                            >
                              +
                            </button>

                          </div>
                        </div>

                        <div className="price-preview">
                          {medicine.price !== null
                            ? `Estimated Price: ₹${medicine.price} / unit`
                            : "Price pending pharmacy confirmation"}
                        </div>

                      </div>
                    ))}

                    {/* MANUAL MEDICINE */}

                    <div className="add-manual-box">

                      <h4>
                        ➕ Add Missing Medicine
                      </h4>

                      <div className="manual-row">

                        <input
                          type="text"
                          placeholder="Medicine Name"
                          value={manualName}
                          onChange={(event) =>
                            setManualName(
                              event.target.value
                            )
                          }
                        />

                        <input
                          type="text"
                          placeholder="Strength"
                          value={manualStrength}
                          onChange={(event) =>
                            setManualStrength(
                              event.target.value
                            )
                          }
                        />

                        <button
                          onClick={addManualMedicine}
                        >
                          Add
                        </button>

                      </div>
                    </div>

                    <div className="total-price">
                      <strong>
                        Estimated Subtotal:
                        ₹{totalPrice.toFixed(2)}
                      </strong>

                      <small>
                        Excludes unconfirmed prices.
                      </small>
                    </div>

                    {/* TERMS */}

                    <div className="terms-box">

                      <h4>Terms & Conditions</h4>

                      <label className="terms-label">

                        <input
                          type="checkbox"
                          checked={termsAccepted}
                          onChange={(event) =>
                            setTermsAccepted(
                              event.target.checked
                            )
                          }
                        />

                        <span>
                          I understand that medicine
                          details require pharmacist
                          verification before placing
                          an actual order.
                        </span>

                      </label>
                    </div>

                    <button
                      className="book-now-button"
                      onClick={bookAllMedicines}
                      disabled={
                        !termsAccepted ||
                        medicines.length === 0
                      }
                    >
                      🛒 {DEMO_MODE
                        ? "Prepare Medicine Cart"
                        : "Add to Cart"}
                    </button>

                    {bookingMessage && (
                      <p className="booking-message">
                        {bookingMessage}
                      </p>
                    )}

                  </div>
                )}

              </div>
            )}

            {/* CHAT OPTIONS */}

            {options[step] && (
              <div className="option-container">

                {options[step].map((option) => (
                  <button
                    key={option}
                    className="chat-option"
                    onClick={() =>
                      handleOption(option)
                    }
                    disabled={
                      isAnalyzing || isThinking
                    }
                  >
                    {option} →
                  </button>
                ))}

              </div>
            )}

          </div>

          {/* MESSAGE INPUT */}

          <div className="chat-input-area">

            <input
              type="text"
              placeholder="Ask Healix AI..."
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  sendMessage();
                }
              }}
              disabled={isThinking}
            />

            <button
              onClick={sendMessage}
              disabled={
                isThinking ||
                isAnalyzing ||
                !input.trim()
              }
            >
              {isThinking
                ? "Thinking..."
                : "Send ➤"}
            </button>

          </div>

          <div className="chat-footer">
            Healix • Your Health, Our Priority
          </div>

        </div>
      </div>
    </>
  );
}

export default Chatbot;

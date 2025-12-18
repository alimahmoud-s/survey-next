"use client";

import { useState, useEffect } from "react";

export default function SurveyForm() {
  // --- State ---
  const [currentStep, setCurrentStep] = useState(0);
  const [lang, setLang] = useState("ar"); // Default Arabic
  const [theme, setTheme] = useState("light"); // Default Light as per last HTML state
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [formData, setFormData] = useState({
    p_name: "",
    p_age: "",
    gender: "",
    college: "",
    year: "",
    mins: "",
    platform: [],
    otherPlatform: "", // specialized helper state
    sessions: "",
    q8: "",
    q9: "",
    q10: "",
    q11: "",
    q12: "",
    q13: "",
    q14: "",
    q15: "",
    crt: "",
  });

  const [errors, setErrors] = useState({});

  // SCRIPT URL
  const SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbx5VkMx3YVHsT3A2ukgLmW_E1ojnJ2K3oIyot44Moz9-wXRHadG3E4WhIPw0_99m_QG/exec";

  // --- Translations ---
  const t = {
    en: {
      title: "Academic Attention & Media Usage",
      subtitle: "PRESS START TO BEGIN STUDY",
      light_mode: "LIGHT MODE",
      dark_mode: "DARK MODE",
      lang_label: "عربي",
      sec1_title: "// SECTION I: PLAYER STATS",
      q_name: "Enter Your Name:",
      q_age: "1. Age (in years):",
      q_gender: "2. Gender:",
      opt_male: "Male",
      opt_female: "Female",
      opt_prefer: "Prefer not to say",
      q_college: "3. College/Faculty:",
      col_comm: "Commerce",
      col_law: "Law",
      col_arts: "Arts",
      col_eng: "Engineering",
      col_cs: "Computer Science",
      col_med: "Medicine",
      col_pharm: "Pharmacy",
      col_dent: "Dentistry",
      q_year: "4. Academic Year:",
      year_1: "1st Year",
      year_2: "2nd Year",
      year_3: "3rd Year",
      year_4: "4th Year",
      year_other: "Other",
      sec2_title: "// SECTION II: DATA CONSUMPTION",
      sec2_def: "Definition: Videos ≤ 60 seconds (TikTok, Reels, Shorts).",
      q_mins: "5. Avg. minutes/day watching fast content?",
      ph_mins: "Minutes per day",
      q_platforms: "6. Platforms used MOST often? (Select all)",
      opt_other: "Other",
      opt_none: "None",
      q_sessions: "7. Sessions per day?",
      sess_1: "1-2 sessions",
      sess_2: "3-5 sessions",
      sess_3: "6-10 sessions",
      sess_4: "10+ sessions",
      sec3_title: "// SECTION III: FOCUS LEVEL",
      scale_freq: "Scale: Never to Very Often",
      q8: "8. Difficult to focus > 20 mins?",
      q9: "9. Urge to check phone while studying?",
      q10: "10. Mind wanders on long texts?",
      q11: "11. Hard to focus after fast content?",
      q12: "12. Need constant stimulation/music?",
      s_never: "Never",
      s_rarely: "Rarely",
      s_sometimes: "Sometimes",
      s_often: "Often",
      s_very: "Very Often",
      sec4_title: "// SECTION IV: HABIT MATRIX",
      scale_agree: "Scale: Strongly Disagree to Strongly Agree",
      q13: "13. I study and watch video simultaneously.",
      q14: "14. I plan study sessions in detail.",
      q15: "15. I frequently procrastinate.",
      s_sd: "Strongly Disagree",
      s_d: "Disagree",
      s_n: "Neutral",
      s_a: "Agree",
      s_sa: "Strongly Agree",
      sec5_title: "// SECTION V: LOGIC TEST",
      q16: "16. Cognitive Reflection Test (CRT)",
      crt_q:
        "A bat and a ball cost $1.10 in total. The bat costs $1.00 more than the ball. How much does the ball cost?",
      ph_ans: "Enter your answer...",
      ph_specify: "Please specify...",
      btn_prev: "PREV",
      btn_next: "NEXT",
      btn_upload: "SUBMIT YOUR ANSWERS",
      alert_name: "Please enter your name.",
      alert_age: "The age must be between 18-24.",
      err_min_18: "Age must be 18 or higher",
      err_max_24: "Age must be 24 or lower",
    },
    ar: {
      title: "الانتباه الأكاديمي واستخدام وسائل الإعلام",
      subtitle: "اضغط ابدأ لبدء الدراسة",
      light_mode: "الوضع المضيء",
      dark_mode: "الوضع المظلم",
      lang_label: "ENGLISH",
      sec1_title: "// القسم الأول: بيانات اللاعب",
      q_name: "أدخل اسمك:",
      q_age: "1. العمر (بالسنوات):",
      q_gender: "2. النوع:",
      opt_male: "ذكر",
      opt_female: "أنثى",
      opt_prefer: "فضل عدم الذكر",
      q_college: "3. الكلية:",
      col_comm: "تجارة",
      col_law: "حقوق",
      col_arts: "آداب",
      col_eng: "هندسة",
      col_cs: "حاسبات ومعلومات",
      col_med: "طب بشري",
      col_pharm: "صيدلة",
      col_dent: "طب أسنان",
      q_year: "4. السنة الدراسية:",
      year_1: "السنة الأولى",
      year_2: "السنة الثانية",
      year_3: "السنة الثالثة",
      year_4: "السنة الرابعة",
      year_other: "أخرى",
      sec2_title: "// القسم الثاني: استهلاك البيانات",
      sec2_def: "تعريف: مقاطع فيديو ≤ 60 ثانية (TikTok, Reels, Shorts).",
      q_mins: "5. متوسط الدقائق/يوم لمشاهدة المحتوى السريع؟",
      ph_mins: "دقائق في اليوم",
      q_platforms: "6. المنصات الأكثر استخدامًا؟ (اختر الكل)",
      opt_other: "أخرى",
      opt_none: "لا يوجد",
      q_sessions: "7. عدد الجلسات في اليوم؟",
      sess_1: "1-2 جلسات",
      sess_2: "3-5 جلسات",
      sess_3: "6-10 جلسات",
      sess_4: "10+ جلسات",
      sec3_title: "// القسم الثالث: مستوى التركيز",
      scale_freq: "المقياس: من أبدًا إلى دائمًا",
      q8: "8. صعوبة في التركيز > 20 دقيقة؟",
      q9: "9. رغبة في تفقد الهاتف أثناء الدراسة؟",
      q10: "10. العقل يشرد في النصوص الطويلة؟",
      q11: "11. صعوبة في التركيز بعد المحتوى السريع؟",
      q12: "12. الحاجة لتحفيز مستمر/موسيقى؟",
      s_never: "أبدًا",
      s_rarely: "نادرًا",
      s_sometimes: "أحيانًا",
      s_often: "غالبًا",
      s_very: "دائمًا",
      sec4_title: "// القسم الرابع: مصفوفة العادات",
      scale_agree: "المقياس: من غير موافق بشدة إلى موافق بشدة",
      q13: "13. أدرس وأشاهد الفيديو في نفس الوقت.",
      q14: "14. أخطط لجلسات الدراسة بالتفصيل.",
      q15: "15. أقوم بالتسويف كثيرًا.",
      s_sd: "غير موافق بشدة",
      s_d: "غير موافق",
      s_n: "محايد",
      s_a: "موافق",
      s_sa: "موافق بشدة",
      sec5_title: "// القسم الخامس: اختبار المنطق",
      q16: "16. اختبار الانعكاس المعرفي (CRT)",
      crt_q:
        "مضرب وكرة يكلفان معًا 1.10 دولار. المضرب يكلف 1.00 دولار أكثر من الكرة. كم تكلفة الكرة؟",
      ph_ans: "أدخل إجابتك...",
      ph_specify: "يرجى التحديد...",
      btn_prev: "السابق",
      btn_next: "التالي",
      btn_upload: "إرسال إجاباتك",
      alert_name: "الرجاء إدخال اسمك.",
      alert_age: "يجب أن يكون العمر بين 18 و 24.",
      err_min_18: "يجب أن يكون العمر 18 أو أكثر",
      err_max_24: "يجب أن يكون العمر 24 أو أقل",
    },
  };

  const strings = t[lang];

  // --- Effects ---
  useEffect(() => {
    // Update Body Class for Theme/Lang
    document.body.className = `${theme}-mode ${lang === "ar" ? "rtl" : ""}`;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    // Neon color logic based on gender
    const root = document.documentElement;
    if (formData.gender === "female") {
      root.style.setProperty("--neon-cyan", "#ff00ff");
    } else {
      root.style.setProperty("--neon-cyan", "#00ffff");
    }
  }, [lang, theme, formData.gender]);

  // --- Logic ---
  function parseArabicNum(str) {
    if (!str) return NaN;
    var d = str.toString();
    d = d.replace(/[٠-٩]/g, function (d) {
      return "٠١٢٣٤٥٦٧٨٩".indexOf(d);
    });
    return parseInt(d);
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox" && name === "platform") {
      let updated = [...formData.platform];
      if (checked) {
        updated.push(value);
      } else {
        updated = updated.filter((v) => v !== value);
      }
      setFormData((prev) => ({ ...prev, platform: updated }));
    } else if (name === "otherPlatform") {
      setFormData((prev) => ({ ...prev, otherPlatform: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validateStep = (step) => {
    let isValid = true;
    let newErrors = {};

    // Helper to check if field is empty
    const check = (field) => {
      if (!formData[field] || formData[field].trim() === "") {
        isValid = false;
        newErrors[field] = true;
      }
    };

    if (step === 0) {
      check("p_name");
      check("p_age");
      if (!formData.gender) {
        isValid = false;
        newErrors.gender = true;
      }
      if (!formData.college) {
        isValid = false;
        newErrors.college = true;
      }
      if (!formData.year) {
        isValid = false;
        newErrors.year = true;
      }

      // Age Logic
      const ageVal = parseArabicNum(formData.p_age);
      if (!isNaN(ageVal)) {
        if (ageVal < 18 || ageVal > 24) {
          isValid = false;
          newErrors.p_age = "range";
        }
      } else if (formData.p_age) {
        // If not empty but NaN
        isValid = false;
        newErrors.p_age = "range";
      }
      if (newErrors.p_name) alert(strings.alert_name);
    }

    if (step === 1) {
      check("mins");
      if (formData.platform.length === 0) {
        isValid = false;
        newErrors.platform = true;
      }
      if (!formData.sessions) {
        isValid = false;
        newErrors.sessions = true;
      }

      // Other validation
      if (
        formData.platform.includes("other") &&
        (!formData.otherPlatform || formData.otherPlatform.trim() === "")
      ) {
        isValid = false;
        newErrors.otherPlatform = true;
      }
    }

    if (step === 2) {
      ["q8", "q9", "q10", "q11", "q12"].forEach((q) => {
        if (!formData[q]) {
          isValid = false;
          newErrors[q] = true;
        }
      });
    }

    if (step === 3) {
      ["q13", "q14", "q15"].forEach((q) => {
        if (!formData[q]) {
          isValid = false;
          newErrors[q] = true;
        }
      });
    }

    if (step === 4) {
      check("crt");
    }

    setErrors(newErrors);
    return isValid;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;

    setLoading(true);

    // Construct Form Data matching Google Sheets expectation
    const data = new URLSearchParams();
    // Flatten platform
    const platforms = [...formData.platform];
    // Replace 'other' with text if exists
    const otherIndex = platforms.indexOf("other");
    if (otherIndex > -1) {
      platforms[otherIndex] = `Other: ${formData.otherPlatform}`;
    }

    Object.keys(formData).forEach((key) => {
      if (key === "platform") {
        data.append("platform", platforms.join(", "));
      } else if (key === "otherPlatform") {
        // Ignore
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        body: data,
      });
      setModalVisible(true);
    } catch (error) {
      alert("Error sending data!");
    } finally {
      setLoading(false);
    }
  };

  // --- Render Helpers ---
  const InputClass = (name) => (errors[name] ? "input-error" : "");

  return (
    <div className="container">
      <header>
        <h1>
          <i
            className="fa-solid fa-gamepad"
            style={{ marginRight: "10px" }}
          ></i>
          {strings.title}
        </h1>
        <p className="subtitle">{strings.subtitle}</p>
      </header>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${(currentStep + 1) * 20}%` }}
        ></div>
      </div>

      <div className="view-toggle-wrapper">
        <div className="switch-group">
          <span id="themeLabel">
            {theme === "light" ? strings.light_mode : strings.dark_mode}
          </span>
          <label className="switch">
            <input
              type="checkbox"
              checked={theme === "light"}
              onChange={() =>
                setTheme((prev) => (prev === "light" ? "dark" : "light"))
              }
            />
            <span className="slider"></span>
          </label>
        </div>
        <button
          type="button"
          className="lang-btn"
          onClick={() => setLang((prev) => (prev === "ar" ? "en" : "ar"))}
        >
          {strings.lang_label}
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {/* SECTION 1 */}
        {currentStep === 0 && (
          <div className="form-section active">
            <h2>{strings.sec1_title}</h2>

            <div
              className={`question-block ${errors.p_name ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_name}</label>
              <input
                type="text"
                name="p_name"
                value={formData.p_name}
                onChange={handleChange}
                className={InputClass("p_name")}
                placeholder="Enter your name"
              />
            </div>

            <div
              className={`question-block ${errors.p_age ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_age}</label>
              <input
                type="text"
                name="p_age"
                value={formData.p_age}
                onChange={handleChange}
                className={InputClass("p_age")}
                placeholder="e.g. 21"
              />
              {errors.p_age === "range" && (
                <p className="error-message visible">{strings.alert_age}</p>
              )}
            </div>

            <div
              className={`question-block ${errors.gender ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_gender}</label>
              <div className="options-group">
                {["male", "female", "prefer_not"].map((val) => (
                  <label key={val} className="option-label">
                    <input
                      type="radio"
                      name="gender"
                      value={val}
                      checked={formData.gender === val}
                      onChange={handleChange}
                    />
                    {val === "male"
                      ? strings.opt_male
                      : val === "female"
                      ? strings.opt_female
                      : strings.opt_prefer}
                  </label>
                ))}
              </div>
            </div>

            <div
              className={`question-block ${errors.college ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_college}</label>
              <div className="options-group">
                {[
                  "Commerce",
                  "Law",
                  "Arts",
                  "Engineering",
                  "Computer Science",
                  "Medicine",
                  "Pharmacy",
                  "Dentistry",
                ].map((val) => (
                  <label key={val} className="option-label">
                    <input
                      type="radio"
                      name="college"
                      value={val}
                      checked={formData.college === val}
                      onChange={handleChange}
                    />
                    {strings[
                      `col_${
                        val === "Computer Science"
                          ? "cs"
                          : val === "Commerce"
                          ? "comm"
                          : val === "Engineering"
                          ? "eng"
                          : val === "Medicine"
                          ? "med"
                          : val === "Dentistry"
                          ? "dent"
                          : val.toLowerCase().substring(0, 4)
                      }`
                    ] || val}
                  </label>
                ))}
              </div>
            </div>

            <div className={`question-block ${errors.year ? "has-error" : ""}`}>
              <label className="q-text">{strings.q_year}</label>
              <div className="options-group">
                {[1, 2, 3, 4, "other"].map((val) => (
                  <label key={val} className="option-label">
                    <input
                      type="radio"
                      name="year"
                      value={val}
                      checked={formData.year == val}
                      onChange={handleChange}
                    />
                    {val === "other"
                      ? strings.year_other
                      : strings[`year_${val}`]}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2 */}
        {currentStep === 1 && (
          <div className="form-section active">
            <h2>{strings.sec2_title}</h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.9em",
                marginBottom: "20px",
              }}
            >
              {strings.sec2_def}
            </p>

            <div className={`question-block ${errors.mins ? "has-error" : ""}`}>
              <label className="q-text">{strings.q_mins}</label>
              <input
                type="text"
                name="mins"
                value={formData.mins}
                onChange={handleChange}
                className={InputClass("mins")}
                placeholder={strings.ph_mins}
              />
            </div>

            <div
              className={`question-block ${errors.platform ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_platforms}</label>
              <div className="options-group">
                {["tiktok", "reels", "shorts"].map((val) => (
                  <label key={val} className="option-label">
                    <input
                      type="checkbox"
                      name="platform"
                      value={val}
                      checked={formData.platform.includes(val)}
                      onChange={handleChange}
                    />
                    {val.charAt(0).toUpperCase() + val.slice(1)}
                  </label>
                ))}
                <label className="option-label">
                  <input
                    type="checkbox"
                    name="platform"
                    value="other"
                    checked={formData.platform.includes("other")}
                    onChange={handleChange}
                  />
                  {strings.opt_other}
                </label>
                <label className="option-label">
                  <input
                    type="checkbox"
                    name="platform"
                    value="none"
                    checked={formData.platform.includes("none")}
                    onChange={handleChange}
                  />
                  {strings.opt_none}
                </label>
              </div>
              {formData.platform.includes("other") && (
                <div style={{ marginTop: "15px" }}>
                  <input
                    type="text"
                    name="otherPlatform"
                    value={formData.otherPlatform}
                    onChange={handleChange}
                    placeholder={strings.ph_specify}
                    className={errors.otherPlatform ? "input-error" : ""}
                  />
                </div>
              )}
            </div>

            <div
              className={`question-block ${errors.sessions ? "has-error" : ""}`}
            >
              <label className="q-text">{strings.q_sessions}</label>
              <div className="options-group">
                {["1-2", "3-5", "6-10", "10+"].map((val, i) => (
                  <label key={val} className="option-label">
                    <input
                      type="radio"
                      name="sessions"
                      value={val}
                      checked={formData.sessions === val}
                      onChange={handleChange}
                    />
                    {strings[`sess_${i + 1}`]}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3 */}
        {currentStep === 2 && (
          <div className="form-section active">
            <h2>{strings.sec3_title}</h2>
            <p style={{ marginBottom: "20px", color: "var(--neon-yellow)" }}>
              {strings.scale_freq}
            </p>

            {["q8", "q9", "q10", "q11", "q12"].map((q, i) => (
              <div
                key={q}
                className={`question-block ${errors[q] ? "has-error" : ""}`}
              >
                <label className="q-text">{strings[q]}</label>
                <div className="scale-options">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <label key={val} className="scale-item">
                      <span>
                        {
                          strings[
                            [
                              "s_never",
                              "s_rarely",
                              "s_sometimes",
                              "s_often",
                              "s_very",
                            ][val - 1]
                          ]
                        }
                      </span>
                      <input
                        type="radio"
                        name={q}
                        value={val}
                        checked={formData[q] == val}
                        onChange={handleChange}
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 4 */}
        {currentStep === 3 && (
          <div className="form-section active">
            <h2>{strings.sec4_title}</h2>
            <p style={{ marginBottom: "20px", color: "var(--neon-yellow)" }}>
              {strings.scale_agree}
            </p>

            {["q13", "q14", "q15"].map((q, i) => (
              <div
                key={q}
                className={`question-block ${errors[q] ? "has-error" : ""}`}
              >
                <label className="q-text">{strings[q]}</label>
                <div className="scale-options">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <label key={val} className="scale-item">
                      <span>
                        {
                          strings[
                            ["s_sd", "s_d", "s_n", "s_a", "s_sa"][val - 1]
                          ]
                        }
                      </span>
                      <input
                        type="radio"
                        name={q}
                        value={val}
                        checked={formData[q] == val}
                        onChange={handleChange}
                      />
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SECTION 5 */}
        {currentStep === 4 && (
          <div className="form-section active">
            <h2>{strings.sec5_title}</h2>
            <div
              className={`question-block border border-dashed border-cyan-500 p-5 ${
                errors.crt ? "has-error" : ""
              }`}
            >
              <label className="q-text">{strings.q16}</label>
              <p className="mb-4">{strings.crt_q}</p>
              <input
                type="text"
                name="crt"
                value={formData.crt}
                onChange={handleChange}
                className={InputClass("crt")}
                placeholder={strings.ph_ans}
              />
            </div>
          </div>
        )}

        {/* NAV Buttons */}
        <div className="nav-buttons">
          {currentStep > 0 && (
            <button type="button" className="secondary" onClick={prevStep}>
              <i className="fa-solid fa-chevron-left"></i> {strings.btn_prev}
            </button>
          )}
          {currentStep < 4 ? (
            <button
              type="button"
              onClick={nextStep}
              style={{ marginLeft: currentStep === 0 ? "auto" : "0" }}
            >
              {strings.btn_next} <i className="fa-solid fa-chevron-right"></i>
            </button>
          ) : (
            <div style={{ width: "100%" }}></div>
          )}
        </div>

        {currentStep === 4 && (
          <div className="submit-btn-wrapper">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <div className="animate-spin h-5 w-5 border-2 border-black rounded-full border-t-transparent mx-auto"></div>
              ) : (
                <>
                  <i
                    className="fa-solid fa-upload"
                    style={{ marginRight: "10px" }}
                  ></i>{" "}
                  {strings.btn_upload}
                </>
              )}
            </button>
          </div>
        )}
      </form>

      {/* MODAL */}
      {modalVisible && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#1a1a1a",
              padding: "40px",
              border: "3px solid #ffcc00",
              boxShadow: "10px 10px 0px #ff0055",
              textAlign: "center",
              color: "#fff",
            }}
          >
            <h2 style={{ color: "#ffcc00", marginBottom: "20px" }}>
              {lang === "ar" ? "تم التقديم!" : "SUBMITTED!"}
            </h2>
            <p style={{ marginBottom: "30px" }}>
              {lang === "ar" ? "شكرا لك" : "Thank you"}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: "#00ffff",
                color: "#000",
                padding: "15px 30px",
                border: "none",
                cursor: "pointer",
              }}
            >
              {lang === "ar" ? "إغلاق" : "CLOSE"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

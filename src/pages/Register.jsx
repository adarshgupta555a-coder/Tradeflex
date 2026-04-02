import React, { useState } from 'react'
import "../css/register.css";
import supabase from "../database/supabase";
import { toast } from 'react-toastify';
const Register = () => {
  const [Loading, setLoading] = useState(false);
  const [Error, setError] = useState(null);
  const [user, setUser] = useState({
    name: "",
    gmail: "",
    phone: "",
    whatsapp: "",
    age: "",
    investment: "",
    state: "",
    city: "",
    gender: "",
    preference: "",
    startDate: "",
    message: ""
  })

  const onChangeForm = (e) => {
    const { name, value } = e.target;

    setUser(prev => ({ ...prev, [name]: value }))
  }

  const validateUser = (user) => {
    const errors = {};

    // Name
    if (!user.name.trim()) {
      errors.name = "Name is required";
    }

    // Gmail
    if (!user.gmail.trim()) {
      errors.gmail = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user.gmail)) {
      errors.gmail = "Invalid email format";
    }

    // Phone
    if (!user.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(user.phone.replace(/\s+/g, ""))) {
      errors.phone = "Invalid Indian phone number";
    }

    // WhatsApp (optional but validate if filled)
    if (user.whatsapp && !/^[6-9]\d{9}$/.test(user.whatsapp.replace(/\s+/g, ""))) {
      errors.whatsapp = "Invalid WhatsApp number";
    }

    // Age
    if (!user.age) {
      errors.age = "Age is required";
    } else if (user.age < 18 || user.age > 100) {
      errors.age = "Age must be between 18 and 100";
    }

    // Investment
    if (!user.investment) {
      errors.investment = "Select investment amount";
    }

    // State
    if (!user.state.trim()) {
      errors.state = "State is required";
    }

    // City
    if (!user.city.trim()) {
      errors.city = "City is required";
    }

    // Gender
    if (!user.gender) {
      errors.gender = "Select gender";
    }

    // Preference
    if (!user.preference) {
      errors.preference = "Select preference";
    }

    // Start Date
    if (!user.startDate) {
      errors.startDate = "Start date required";
    }

    // Message (optional but limit length)
    if (user.message && user.message.length > 200) {
      errors.message = "Message too long (max 200 chars)";
    }

    return errors;
  };



  const onFormHandler = async (e) => {
    e.preventDefault();
    const toastId = toast.loading("Processing... ⏳");
    console.log("submit")
    setLoading(true)

    const validationErr = validateUser(user);

    if (Object.keys(validationErr).length > 0) {
      setError(validationErr);
      for (const key in validationErr) {
        const err = validationErr[key];
        toast.warning(err);
        
      }

      toast.update(toastId, {
      render: "please fill data perfectly.",
      type: "error",
      isLoading: false,
      autoClose: 3000,
    });
      setLoading(false)
      return;
    }


    setTimeout(() => {
          setLoading(false)
          console.log(user)
    toast.update(toastId, {
      render: "Success ✅",
      type: "success",
      isLoading: false,
      autoClose: 3000,
    });
    }, 3000);

    // const {error} = await supabase
    // .from("register")
    // .insert([{

    // }])


    
  }

  // if (Error) {
  //   for (const key in Error) {      
  //     const err = Error[key];
  //     console.log(err)
  //   }
  // }


  return (
    <>
      {/* ── MAIN ── */}
      <main className="relative z-10 pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2 glass-orange px-4 py-1.5 rounded-full mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E56B15] pulse2" />
              <span className="text-[11px] text-[#E56B15] font-semibold tracking-widest uppercase">
                Join TradeFlex Today
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black leading-tight mb-3">
              Create Your <span className="grad-text">Account</span>
            </h1>
            <p className="text-white/40 text-sm max-w-sm mx-auto leading-relaxed">
              Start your trading journey in minutes. Fill in your details below and
              unlock premium access.
            </p>
            {/* Progress dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              <div className="step-dot active" />
              <div className="step-dot" />
              <div className="step-dot" />
            </div>
          </div>
          {/* ── FORM CARD ── */}
          <div
            className="form-card glass rounded-3xl border border-white/[0.06] p-7 sm:p-10 shadow-2xl"
            style={{
              boxShadow:
                "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04), 0 0 80px rgba(229,107,21,0.04)"
            }}
          >
            <form id="registerForm" onSubmit={onFormHandler}>
              {/* ── SECTION 1: Personal Info ── */}
              <div className="section-divider">
                <span>Personal Info</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                {/* Name */}
                <div className="sm:col-span-2">
                  <label className="field-label required-dot" htmlFor="name">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    className="field"
                    value={user.name}
                    onChange={onChangeForm}
                    required
                  />
                </div>
                {/* Gmail */}
                <div>
                  <label className="field-label required-dot" htmlFor="gmail">
                    Gmail Address
                  </label>
                  <div className="relative">
                    <input
                      id="gmail"
                      name="gmail"
                      type="email"
                      placeholder="you@gmail.com"
                      className="field pl-11"
                      value={user.gmail}
                      onChange={onChangeForm}
                      required=""
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E56B15] opacity-60">
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                  </div>
                </div>
                {/* Phone */}
                <div>
                  <label className="field-label required-dot" htmlFor="phone">
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="field pl-11"
                      value={user.phone}
                      onChange={onChangeForm}
                      required=""
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E56B15] opacity-60">
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.54a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 15.7v1.22z" />
                      </svg>
                    </span>
                  </div>
                </div>
                {/* Age */}
                <div>
                  <label className="field-label required-dot" htmlFor="phone">
                    Age
                  </label>
                  <div className="relative">
                    <input
                      id="age"
                      name="age"
                      type="number"
                      placeholder="20+ age"
                      className="field pl-11"
                      value={user.age}
                      onChange={onChangeForm}
                      required=""
                    />

                  </div>
                </div>
                {/* WhatsApp */}
                <div>
                  <label className="field-label" htmlFor="whatsapp">
                    WhatsApp Number
                  </label>
                  <div className="relative">
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="field pl-11"
                      value={user.whatsapp}
                      onChange={onChangeForm}
                      required
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 opacity-70">
                      <svg
                        width={15}
                        height={15}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.555 4.122 1.526 5.854L0 24l6.334-1.662A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.368l-.36-.214-3.725.977.993-3.63-.235-.373A9.818 9.818 0 1112 21.818z" />
                      </svg>
                    </span>
                  </div>
                </div>
                {/* Gender */}
                <div>
                  <label className="field-label required-dot">Gender</label>
                  <div className="radio-group mt-1">
                    <div className="radio-option">
                      <input
                        type="radio"
                        id="male"
                        name="gender"
                        defaultValue="male"
                        checked={user.gender === "male"}
                        onChange={onChangeForm}

                      />
                      <label htmlFor="male">
                        <span>♂</span> Male
                      </label>
                    </div>
                    <div className="radio-option">
                      <input
                        type="radio"
                        id="female"
                        name="gender"
                        defaultValue="female"
                        checked={user.gender === "female"}
                        onChange={onChangeForm}
                      />
                      <label htmlFor="female">
                        <span>♀</span> Female
                      </label>
                    </div>
                    <div className="radio-option">
                      <input
                        type="radio"
                        id="other"
                        name="gender"
                        defaultValue="other"

                        checked={user.gender === "other"}
                        onChange={onChangeForm}
                      />
                      <label htmlFor="other">
                        <span>⚧</span> Other
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              {/* ── SECTION 2: Location ── */}
              <div className="section-divider">
                <span>Location</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                {/* State */}
                <div>
                  <label className="field-label required-dot" htmlFor="state">
                    State
                  </label>
                  <div className="relative">
                    <input
                      id="state"
                      name="state"
                      type="text"
                      placeholder="e.g. Maharashtra"
                      className="field pl-11"
                      value={user.state}
                      onChange={onChangeForm}
                      required=""
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E56B15] opacity-60">
                      <svg
                        width={14}
                        height={14}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx={12} cy={10} r={3} />
                      </svg>
                    </span>
                  </div>
                </div>
                {/* City */}
                <div>
                  <label className="field-label required-dot" htmlFor="city">
                    City
                  </label>
                  <div className="relative">
                    <input
                      id="city"
                      name="city"
                      type="text"
                      placeholder="e.g. Mumbai"
                      className="field pl-11"
                      value={user.city}
                      onChange={onChangeForm}
                      required=""
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#E56B15] opacity-60">
                      <svg
                        width={14}
                        height={14}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <rect x={2} y={7} width={20} height={14} rx={2} />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              {/* ── SECTION 3: Investment & Trading Preference ── */}
              <div className="section-divider">
                <span>Investment Details</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                {/* Investment Amount */}
                <div>
                  <label className="field-label required-dot" htmlFor="investment">
                    Investment Budget
                  </label>
                  <div className="select-wrap">
                    <select
                      id="investment"
                      name="investment"
                      className="field cursor-pointer"
                      value={user.investment}
                      onChange={onChangeForm}
                      required
                    >
                      <option value="" disabled="" selected="" hidden="">
                        Select budget range
                      </option>
                      <option value="lt50k">Less than ₹50,000</option>
                      <option value="1l-3l">₹1 Lakh – ₹3 Lakhs</option>
                      <option value="5l-9l">₹5 Lakhs – ₹9 Lakhs</option>
                      <option value="gt10l">More than ₹10 Lakhs</option>
                    </select>
                  </div>
                </div>
                {/* Trading Preference */}
                <div>
                  <label className="field-label required-dot" htmlFor="preference">
                    Trading Preference
                  </label>
                  <div className="select-wrap">
                    <select
                      id="preference"
                      name="preference"
                      className="field cursor-pointer"
                      value={user.preference}
                      onChange={onChangeForm}
                      required=""
                    >
                      <option value="" disabled="" selected="" hidden="">
                        Select time horizon
                      </option>
                      <option value="1-2days">1 – 2 Days</option>
                      <option value="2-3days">2 – 3 Days</option>
                      <option value="1-2weeks">1 – 2 Weeks</option>
                      <option value="1-6months">1 – 6 Months</option>
                      <option value="daily">Daily</option>
                    </select>
                  </div>
                </div>
                {/* Start Date */}
                <div className="sm:col-span-2">
                  <label className="field-label required-dot" htmlFor="startdate">
                    Preferred Start Date
                  </label>
                  <div className="relative">
                    <input
                      id="startdate"
                      name="startDate"
                      type="date"
                      className="field"
                      value={user.startDate}
                      onChange={onChangeForm}
                      required=""
                    />
                  </div>
                  <p className="text-[11px] text-white/25 mt-1.5 ml-1">
                    When would you like to begin trading?
                  </p>
                </div>
              </div>
              {/* ── SECTION 4: Message ── */}
              <div className="section-divider">
                <span>Additional Info</span>
              </div>
              <div className="mb-8">
                <label className="field-label" htmlFor="message">
                  Message / Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us your trading goals, experience level, or any questions you have..."
                  className="field resize-none leading-relaxed"
                  value={user.message}
                  onChange={onChangeForm}
                  defaultValue={""}
                />
                <p className="text-[11px] text-white/20 mt-1.5 ml-1">
                  Optional — but we love hearing from you!
                </p>
              </div>
              {/* ── Terms notice ── */}
              <div className="glass-orange rounded-2xl px-5 py-4 mb-7 flex items-start gap-3">
                <span className="text-[#E56B15] mt-0.5 flex-shrink-0">
                  <svg
                    width={16}
                    height={16}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <circle cx={12} cy={12} r={10} />
                    <line x1={12} y1={8} x2={12} y2={12} />
                    <line x1={12} y1={16} x2="12.01" y2={16} />
                  </svg>
                </span>
                <p className="text-xs text-white/45 leading-relaxed">
                  By registering, you agree to TradeFlex's{" "}
                  <span className="text-[#E56B15] cursor-pointer hover:underline">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-[#E56B15] cursor-pointer hover:underline">
                    Privacy Policy
                  </span>
                  . Trading involves financial risk — please invest responsibly.
                </p>
              </div>
              {/* ── ACTION BUTTONS ── */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Submit */}
                <button
                  type="submit"
                  disabled={Loading}
                  className="flex-1 shimmer-btn py-4 rounded-2xl font-bold text-white text-sm shadow-2xl hover:scale-[1.02] transition-all"
                  style={{ boxShadow: "0 8px 32px rgba(229,107,21,0.35)" }}
                >
                  🚀 &nbsp; Create My Account
                </button>
                {/* Reset */}
                <button type="reset" className="reset-btn sm:w-36 text-sm">
                  ↺ &nbsp; Reset
                </button>
              </div>
              {/* Social proof under buttons */}
              <div className="flex items-center justify-center gap-5 mt-6 pt-5 border-t border-white/[0.05]">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-400 to-red-500 border-2 border-[#111] text-[9px] flex items-center justify-center font-bold">
                    RJ
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-[#111] text-[9px] flex items-center justify-center font-bold">
                    SM
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-teal-500 border-2 border-[#111] text-[9px] flex items-center justify-center font-bold">
                    AK
                  </div>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 border-2 border-[#111] text-[9px] flex items-center justify-center font-bold">
                    LP
                  </div>
                </div>
                <p className="text-xs text-white/30">
                  <span className="text-white/55 font-semibold">180,000+</span>{" "}
                  traders already joined
                </p>
              </div>
            </form>
          </div>
          {/* Bottom note */}
          <p className="text-center text-xs text-white/18 mt-7">
            © 2025 TradeFlex Inc. &nbsp;·&nbsp; Secure 256-bit SSL Encrypted
          </p>
        </div>
      </main>
    </>

  )
}

export default Register

"use client"
import React, { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronLeft, faUtensils } from '@fortawesome/free-solid-svg-icons';
import { faCalendar, faClock } from '@fortawesome/free-regular-svg-icons';
import Personnes from './mini_components/Personnes';
import Dates from './mini_components/Dates';
import Times from './mini_components/Times';
import DateConverter from './mini_components/DateConverter';
import { ChampsFormulaire } from './mini_components/ChampsFormulaire';

const containerVariants = {
  hidden: {
    opacity: 0,
    y: -50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};
const menuContentVariants = {
  hidden: {
    opacity: 0,
    height: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: "easeInOut",
    },
  },
  visible: {
    opacity: 1,
    height: "auto",
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
      // Stagger the opacity and height animations
      opacity: { delay: 0.1 },
      height: { duration: 0.3 },
    },
  },
};

const ReserveTable = () => {
    const [numberPersonneSelected, setNumberPersonneSelected] = useState("+11");
  const [showFirstForm, setShowFirstForm] = useState(true);
  const [selectedTime, setSelectedTime] = useState("21:16");
  const [isMenuPersonneOpen, setIsMenuPersonneOpen] = useState(true);
  const [isMenuDateOpen, setIsMenuDateOpen] = useState(false);
  const [isMenuTimeOpen, setIsMenuTimeOpen] = useState(false);
  const [isValidatedChamps, setIsValidatedChamps] = useState(false);
  const [showNextForm, setShowNextForm] = useState(false);
  const [isFocused, setIsFocused] = useState(null);
  //form fields
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  ///
  const [validationInfo, setValidationInfo] = useState(null);
  const [errors, setErrors] = useState({});
  const [alertMessage, setAlertMessage] = useState("");

  const [isReserved, setIsReserved] = useState(false);
  const [loading, setLoading] = useState(false);
  const handleShowMenu = (whichMenu) => {
    if (whichMenu === "personneMenu") {
      setIsMenuPersonneOpen(!isMenuPersonneOpen);
      setIsMenuDateOpen(false);
      setIsMenuTimeOpen(false);
    } else if (whichMenu === "dateMenu") {
      setIsMenuDateOpen(!isMenuDateOpen);
      setIsMenuPersonneOpen(false);
      setIsMenuTimeOpen(false);
    } else if (whichMenu === "timeMenu") {
      setIsMenuTimeOpen(!isMenuTimeOpen);
      setIsMenuPersonneOpen(false);
      setIsMenuDateOpen(false);
    }
  };
  const validateFirstForm = () => {
    if (!isValidatedChamps) {
      setShowNextForm(true);
      setShowFirstForm(false);
    }
  };
  const handlePresecedent = () => {
    if (!isValidatedChamps) {
      setShowNextForm(false);
      setShowFirstForm(true);
    }
  };
   const getTodayDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    return `${year}-${month}-${day}`;
  };
  const [selectedDate, setSelectedDate] = useState(getTodayDate());
  return (
    <>
      <motion.div
        className=" md:w-[75%] w-full  flex  items-center flex-col min-h-[500px] p-10 gap-2   "
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <header className="text-white flex flex-col items-center gap-5 mb-4 ">
          <motion.div
            className="bg-amber-400 w-[90px] h-[90px] rounded-full flex justify-center items-center bg-gradient-to-r from-amber-400 to-orange-500"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.8 }}
          >
            <FontAwesomeIcon icon={faUtensils} className="text-5xl" />
          </motion.div>
          <h1 className="text-5xl font-bold text-amber-400 tracking-wide uppercase">
            Reservation
          </h1>
        </header>
        {showFirstForm && (
          <motion.section
            initial={{ opacity: 0, x: -90, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-white bg-white   w-full  rounded-3xl border-3 p-3 border-orange-400 "
          >
            <div className="  w-full bg-white  rounded-2xl ">
              <div
                className="flex bg-gradient-to-r from-amber-400 to-orange-500 justify-between p-3 text-black  rounded-t-2xl cursor-pointer mb-[1px] "
                onClick={() => handleShowMenu("personneMenu")}
              >
                <h1 className="text-gray-700 p-1 text-xl  font-semibold cursor-pointer flex justify-center items-center ">
                  <FontAwesomeIcon
                    icon={faUtensils}
                    className="cursor-pointer text-2xl"
                  />{" "}
                  <span className="cursor-pointer  ml-4">
                    {numberPersonneSelected} Personne
                  </span>{" "}
                </h1>
                <div className="p-1 text-2xl font-mono font-bold italic cursor-pointer text-gray-700">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isMenuPersonneOpen ? "down" : "left"}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FontAwesomeIcon
                        icon={
                          isMenuPersonneOpen ? faChevronDown : faChevronLeft
                        }
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <AnimatePresence>
                {isMenuPersonneOpen && (
                  <motion.div
                    variants={menuContentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    className="  p-2 flex gap-5 flex-wrap justify-center items-center overflow-hidden"
                  >
                    <Personnes
                      numberPersonneSelected={numberPersonneSelected}
                      setNumberPersonneSelected={setNumberPersonneSelected}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="w-full">
              <div
                className="flex  bg-gradient-to-r from-amber-400 to-orange-500 justify-between p-3 text-black cursor-pointer mb-[1px]"
                onClick={() => handleShowMenu("dateMenu")}
              >
                <h1 className=" text-gray-700 p-1 text-xl  font-semibold cursor-pointer flex justify-center items-center ">
                  <FontAwesomeIcon
                    icon={faCalendar}
                    className="cursor-pointer text-2xl "
                  />{" "}
                  <span className="cursor-pointer ml-4 capitalize ">
                    <DateConverter selectedDate={selectedDate} />
                  </span>{" "}
                </h1>
                <div className="p-1 text-2xl font-mono font-semibold italic cursor-pointer text-gray-700 ">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isMenuDateOpen ? "down" : "left"}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FontAwesomeIcon
                        icon={isMenuDateOpen ? faChevronDown : faChevronLeft}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <AnimatePresence>
                {isMenuDateOpen && (
                  <motion.div
                    className=" p-2 flex gap-5 flex-wrap justify-center items-center overflow-hidden  "
                    variants={menuContentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                  >
                    <Dates
                      setSelectedDate={setSelectedDate}
                      selectedDate={selectedDate}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className="w-full">
              <div
                className="flex bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500 justify-between p-3 text-black rounded-b-2xl  cursor-pointer mb-[1px] "
                onClick={() => handleShowMenu("timeMenu")}
              >
                <h1 className="p-1 text-xl text-gray-700 font-semibold  cursor-pointer flex justify-center items-center ">
                  <FontAwesomeIcon
                    icon={faClock}
                    className="cursor-pointer text-2xl"
                  />{" "}
                  <span className="cursor-pointer ml-4">
                    {selectedTime === ""
                      ? "Sélectionner une heure"
                      : selectedTime}
                  </span>{" "}
                </h1>
                <div className="p-1 text-2xl font-mono font-semibold text-gray-700 cursor-pointer ">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isMenuTimeOpen ? "down" : "left"}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <FontAwesomeIcon
                        icon={isMenuTimeOpen ? faChevronDown : faChevronLeft}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <AnimatePresence>
                {isMenuTimeOpen && (
                  <motion.div
                    className=" p-2 flex gap-5 flex-wrap justify-center items-center overflow-hidden"
                    variants={menuContentVariants}
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                  >
                    <Times
                      selectedTime={selectedTime}
                      setSelectedTime={setSelectedTime}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <div className=" p-5 mt-10 flex justify-center items-center ">
              <button
                onClick={validateFirstForm}
                className={` text-center text-[20px] font-bold text-gray-700 p-3 px-8 rounded-3xl w-full cursor-pointer border-b-3 transition duration-500 ease ${
                  !isValidatedChamps
                    ? "bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500bg-gradient-to-r from-amber-400 to-orange-500"
                    : "bg-gray-700 text-white opacity-50 "
                } `}
              >
                {!isValidatedChamps
                  ? "Continuer"
                  : "Veuillez remplir tous les champs"}
              </button>
            </div>
          </motion.section>
        )}
        {showNextForm && (
          <motion.form
            initial={{ opacity: 0, x: 90, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.5 }}
            className=" bg-white lg:w-[100%] w-100 font-semibold rounded-3xl border-3 border-[#F0B600] flex flex-col gap-9 justify-center items-center p-10  "
          >
            <ChampsFormulaire
              isFocused={isFocused}
              setIsFocused={setIsFocused}
              champs={nom}
              setChamps={setNom}
              field="Nom"
              error={errors?.nom || ""}
            />
            <ChampsFormulaire
              isFocused={isFocused}
              setIsFocused={setIsFocused}
              champs={prenom}
              setChamps={setPrenom}
              field="Prenom"
              error={errors?.prenom || ""}
            />
            <ChampsFormulaire
              isFocused={isFocused}
              setIsFocused={setIsFocused}
              champs={email}
              setChamps={setEmail}
              field="Email"
              type="email"
              error={errors?.email || ""}
            />

            <ChampsFormulaire
              isFocused={isFocused}
              setIsFocused={setIsFocused}
              champs={phone}
              setChamps={setPhone}
              field="Tel"
              type="tel"
              error={errors?.phone || ""}
            />
            <div className="relative w-full md:w-4/5">
              <label
                htmlFor=""
                className={`absolute left-4 pointer-events-none transition-all duration-300 ease-out z-10 bg-white px-1  ${
                  isFocused === "message" || message
                    ? "top-[-8px] text-xs text-amber-500 font-medium"
                    : "top-4 text-sm text-gray-500"
                } `}
              >
                Message
              </label>
              <textarea
                name=""
                className={`w-full p-4 pt-5 
          border-2 rounded-xl 
          bg-white
          transition-all duration-300 ease-out
          focus:outline-none focus:ring-0
          placeholder-transparent ${isFocused === "message" || message?
        'border-amber-400 focus:border-amber-500 shadow-lg shadow-amber-100' : "border-gray-300 hover:border-gray-400 focus:border-amber-400"
        }`}
                id=""
                value={message}
                onFocus={() => setIsFocused("message")}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => setMessage(e.target.value)}
              >
              </textarea>
              <span className="text-red-400 absolute bottom-[-19px] left-1 text-sm">
                {errors?.message || ""}
              </span>
            </div>
            <div className="lg:w-[65%] w-[100%] p-2 flex gap-6 text-white ">
              <button
                type="button"
                className={`w-1/2 bg-gradient-to-r from-amber-400 to-orange-500 p-3 rounded-full cursor-pointer hover:scale-105 transition-all border-b-3 border-gray-700 duration-300 ease-out  hover:bg-[#f09000]`}
                onClick={handlePresecedent}
                disabled={loading}
              >
                Précedent
              </button>
              <button
                type="button"
                className={`w-1/2 py-2 p-3 rounded-full border-b-3 border-gray-700 cursor-pointer hover:scale-105 transition-all duration-300 ease-out  ${loading ? 'bg-gray-400' : "bg-gradient-to-r from-amber-400 to-orange-500 hover:bg-[#f09000]" } `}
                // onClick={validateFormation}
                disabled={loading}
              >
                {loading ? (
                  <div className="flex justify-center items-center ">
                    <LoadingIcons.ThreeDots width='40px' fill="white" />
                  </div>
                ) : (
                  "Réserver"
                )}
              </button>
            </div>
          </motion.form>
        )}
      </motion.div>
      <div className="fixed top-4 right-4 z-50 max-w-md animate-in slide-in-from-right duration-300">
        <AnimatePresence>
          {alertMessage && (
            <motion.div
              className={`bg-red-50 border border-green-200} rounded-lg shadow-lg p-4 flex items-start gap-3 z-90`}
              key="alert"
              initial={{ opacity: 0, y: -200 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -200 }}
              transition={{ duration: 0.3 }}
            >
              <AlertCircle
                className={`w-5 h-5 text-red-600 flex-shrink-0 mt-0.5`}
              />

              <div className="flex-1">
                <h3 className={`text-sm font-medium text-red-800 mb-1`}>
                  Error
                </h3>
                <p className={`text-sm text-red-700`}>{alertMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default ReserveTable

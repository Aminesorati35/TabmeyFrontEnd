import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

const Personnes = ({ numberPersonneSelected, setNumberPersonneSelected }) => {
    const NumberOfPersonnes = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "+11",
];
const handleNumberSelected=(number)=>{
  setNumberPersonneSelected(number)
  if(numberPersonneSelected===number){
    setNumberPersonneSelected('')
  }
}
  return NumberOfPersonnes.map((nbr, index) => (
    <div
      onClick={() => handleNumberSelected(nbr)}
      key={index}
      className={`  bg-gradient-to-r from-amber-400 to-orange-500 w-16 h-16 p-5 rounded-4xl flex justify-center items-center cursor-pointer transition duration-200 ease-in ${
        numberPersonneSelected === nbr ? "border-gray-700 border-4" : ""
      } `}
    >
      <h1
        key={index}
        className=" flex items-center justify-center cursor-pointer text-gray-700 font-bold"
      >
        <span className="mr-1 cursor-pointer text-white   ">{nbr}</span>
        <span>
          <FontAwesomeIcon className="cursor-pointer text-white  " icon={faUser} />
        </span>
      </h1>
    </div>
  ));
};


export default Personnes

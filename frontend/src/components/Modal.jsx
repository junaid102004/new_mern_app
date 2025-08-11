import React from "react";

const Modal = ({ isOpen, onClosed, children }) => {
    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 flex justify-center z-50 items-center">
                    <div className="fixed inset-0 bg-black opacity-50"></div>
                    <div className="absolute bg-white p-4 rounded-lg z-10">
                        <button
                            className="text-black font-semibold hover:text-gray-700 focus:outline-none mr-2"
                            onClick={onClosed}
                        >
                            Close
                        </button>
                        {children}
                        
                    </div>
                   
                </div>
            
            )}
        </>
    );
};

export default Modal;

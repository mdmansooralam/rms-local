import React from "react";
import { Modal, Button } from "react-bootstrap";
import successIcon from "../../assets/image/icon/sucessfull.svg";


const PrintSucesspopup = ({ show, handleClose }) => {
  return (
    <Modal show={show} onHide={handleClose} centered dialogClassName="custom-modal">
      <Modal.Body className="text-center p-8">
        <div className="d-flex align-items-center justify-content-center   gap-8 mb-8 mt-6">
          <div className="bg-brand-50 rounded-circle p-4">
             <img src={successIcon} alt="success" width={40} height={40} />
          </div>
          <h3 className=" fw-semibold text-neutral-700">Bill Printed Successfully!</h3>
        </div>


        <p className="text-neutral-400 text-start pb-6 fw-medium ">
          your document has been Successfully Printed. thank you for using our printing services.
        </p>

        <div className="d-flex justify-content-center mt-2 mb-2">
          <Button
            variant="primary"
            onClick={handleClose}
            className="w-100 rounded-pill"
          >
            Back to history
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default PrintSucesspopup;

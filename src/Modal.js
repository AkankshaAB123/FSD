import ReactDOM from "react-dom";

function Modal({children}){
    return ReactDOM.createPortal(
        <div style={{backgroundColor:"red",padding:"20px"}}>
           <h2>Inside the modal component</h2>
          {children}
        </div>,
        document.getElementById("portal-root")
    );
}

export default Modal;

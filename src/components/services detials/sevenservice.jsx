import "./detials.css"
import { useNavigate } from "react-router-dom";

function SevenServices(){
                      const navigate = useNavigate();
    
    return(
        <>
        <div className="servicedetials">
            <div className="row">
               <div className="col-md-12">
 <div className="box">
    <i className="fas fa-tooth"></i>
    <h4>Professional Dental Cleaning Service</h4>
    <p>
        Utilizes the latest techniques for tartar removal and teeth polishing using laser or ultrasonic devices, ensuring deep cleaning and protection against gum inflammation. The service includes a comprehensive oral health examination with a report highlighting potential issues and recommendations for treatment or follow-up, along with daily dental care tips.
    </p>
    <p>July 14, 2025</p>
</div>
</div>
            </div>
           <div className="row  m-2">
  <div className="buttons">
  
     <button
      className="btn w-100 btn-warning m-2"
      onClick={() => navigate(-1)}
    >
      <i className="fas fa-exclamation-triangle w-100"></i>
      Return to Service
    </button>

  
  </div>
</div>
        </div>
        </>
    )
}
export default SevenServices
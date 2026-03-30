import "./special.css"
import Button from 'react-bootstrap/Button';

function Special(){
    return(
        <>
        <div className="special">
          <div className="continer">
    <h4>Our Distinguished Services</h4>
    <p>
        At Medora Medical Center, we offer a comprehensive range of high-quality healthcare services. Our specialized medical team ensures exceptional care and a unique treatment experience tailored to your needs.
    </p>
</div>
<div className="content">
   <div className="row">
    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-child me-2"></i> {/* Child for Pediatric ICU */}
            <h5>Pediatric Intensive Care Unit</h5>
            <p>
                Specialized care for children up to 5 years old in a sterile and safe environment, equipped with continuous cardiac and respiratory monitoring. The team includes pediatricians, pulmonologists, and pediatric cardiologists, along with highly trained nurses skilled in critical care, nutritional support, and respiratory therapy.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-brain me-2"></i> {/* Brain for Mental Health */}
            <h5>Mental Health & Psychological Support Clinic</h5>
            <p>
                Offers individual and group counseling and therapy sessions for a wide range of mental health conditions such as stress, depression, and anxiety, under the supervision of psychiatrists and social workers. Services include cognitive behavioral therapy, family counseling.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-tooth me-2"></i> {/* Tooth for Dental Cleaning */}
            <h5>Professional Dental Cleaning Service</h5>
            <p>
                Utilizes the latest techniques for tartar removal and laser or ultrasonic polishing to ensure deep cleaning and prevention of gum disease. Followed by a comprehensive oral examination with a detailed report highlighting any potential issues, treatment recommendations, follow-up advice, and daily oral hygiene tips.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-apple-alt me-2"></i> {/* Apple for Nutrition */}
            <h5>Therapeutic Nutrition Service</h5>
            <p>
                Personalized nutrition plans tailored for obesity, malnutrition, and metabolic disorders such as diabetes and high cholesterol, designed by certified nutritionists. Includes weekly follow-up sessions to monitor progress and adjust plans, plus educational workshops on healthy meal preparation and breaking bad eating habits.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-heartbeat me-2"></i> {/* Heartbeat for Chronic Diseases */}
            <h5>Chronic Diseases Clinic</h5>
            <p>
                Dedicated to the ongoing management of diabetes, hypertension, heart disease, and chronic lung conditions, with individualized treatment plans including prescribed medications and lifestyle modification programs. Services feature regular organ function monitoring, educational workshops for patients and families.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-walking me-2"></i> {/* Walking for Physiotherapy */}
            <h5>Physiotherapy & Rehabilitation Unit</h5>
            <p>
                Advanced therapeutic programs and modern techniques to restore movement and muscle strength after sports injuries or major surgeries. Sessions are supervised by certified physiotherapists using electrical stimulation devices and customized exercises to accelerate recovery, reduce pain, and include patient.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-user-md me-2"></i> {/* Doctor for Family Medicine */}
            <h5>Family Medicine Clinic</h5>
            <p>
                Provides comprehensive care for all family members from children to seniors, including routine check-ups for early detection of chronic diseases like diabetes and hypertension, preventive vaccination programs, and long-term health management. Supported by specialized family physicians ensuring integrated follow-up.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>

    <div className="col-md-4">
        <div className="box">
            <i className="fas fa-eye me-2"></i> {/* Eye for Ophthalmology */}
            <h5>Ophthalmology & Eye Surgery Unit</h5>
            <p>
                Offers advanced vision assessments including visual acuity testing and fundus photography, along with surgical treatments for cataracts, LASIK vision correction, and corneal procedures. The team of consultant ophthalmologists uses state-of-the-art laser systems and microsurgical equipment to ensure precision and patient safety.
            </p>
            <Button variant="danger">Book Appointment</Button>
        </div>
    </div>
</div>
</div>
        </div>
        </>
    )
}
export default  Special
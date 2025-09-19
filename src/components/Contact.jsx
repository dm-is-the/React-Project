import { Alert } from "bootstrap";

export default function Contact() {
  return (
    <div className="container mt-4">
      <h2 className="fw-semibold mb-4">Contact Us</h2>
      <form className="card p-4 shadow-sm">
        <div className="mb-3">
          <input type="text" placeholder="Name" className="form-control" />
        </div>
        <div className="mb-3">
          <input type="email" placeholder="Email" className="form-control" />
        </div>
        <div className="mb-3">
          <textarea placeholder="Your Message" rows="4" className="form-control"></textarea>
        </div>
        <button type="submit" className="btn btn-success">Send</button>
      </form>
    </div>
  );
}

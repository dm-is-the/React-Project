const courses = [
  { id: 1, name: "Full Stack Web Development", duration: "6 months" },
  { id: 2, name: "Data Science with Python", duration: "4 months" },
  { id: 3, name: "Java Backend Development", duration: "5 months" }
];

export default function Courses() {
  return (
    <div className="container mt-4">
      <h2 className="fw-semibold mb-4">Our Courses</h2>
      <div className="row">
        {courses.map(course => (
          <div key={course.id} className="col-md-4 mb-3">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{course.name}</h5>
                <p className="card-text">Duration: {course.duration}</p>
                <button onClick={"btn btn-primary"}> Enroll Now </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

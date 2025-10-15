export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-8 max-w-3xl w-full">
        
        <div className="flex flex-col items-center text-center">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
            alt="Profile"
            className="w-40 h-40 rounded-full object-cover shadow-md border-4 border-indigo-500"
          />
          <h2 className="text-3xl font-bold mt-4 text-gray-800">John Doe</h2>
          <p className="text-indigo-600 font-medium">Full Stack Developer | MERN Specialist</p>
        </div>

        <div className="mt-6 bg-gray-50 p-4 rounded-md border-l-4 border-indigo-500">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Professional Summary</h3>
          <p className="text-gray-600 leading-relaxed">
            Passionate Full Stack Developer with 3+ years of hands-on experience in building scalable 
            web applications using the MERN stack. Skilled in REST API development, UI/UX optimization, 
            and performance tuning. Strong problem solver with a focus on clean, maintainable code and 
            teamwork in agile environments.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
          <div className="bg-gray-50 p-4 rounded-md shadow-sm">
            <p><strong>Email:</strong> johndoe@example.com</p>
            <p><strong>Location:</strong> Kochi, India</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-md shadow-sm">
            <p><strong>Experience:</strong> 3+ Years</p>
            <p><strong>Availability:</strong> Open to Opportunities</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const jobsList = [
    { id: 1, title: 'Frontend Developer (React)', company: 'TechBD Ltd', location: 'Dhaka', salary: '৳৫০,০০০ - ৳৭০,০০০' },
    { id: 2, title: 'Python Backend Developer', company: 'SoftCode', location: 'Remote', salary: '৳৬০,০০০ - ৳৯০,০০০' },
    { id: 3, title: 'Digital Marketer', company: 'Kormobazar', location: 'Chittagong', salary: '৳২৫,০০০ - ৳৩৫,০০০' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">উপলব্ধ সকল চাকরি</h1>
        
        <div className="space-y-4">
          {jobsList.map((job) => (
            <div key={job.id} className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-xl font-semibold text-blue-600">{job.title}</h2>
              <p className="text-gray-600 font-medium">{job.company}</p>
              <div className="flex gap-4 text-sm text-gray-500 mt-2">
                <span>📍 {job.location}</span>
                <span>💰 {job.salary}</span>
              </div>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm">
                আবেদন করুন
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function Header({ movieName, language, theatreName, time, date }) {
  return (
    <div className="w-full mx-auto p-2 bg-white shadow-md rounded-md">
      {/* Movie title + language */}
        <div className="flex items-baseline justify-center space-x-2 mb-2">
            <h1 className="text-2xl font-bold text-gray-800">{movieName}</h1>
            <p className="text-sm text-gray-500">({language})</p>
        </div>


      {/* Theatre info + time/date */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-2 text-sm text-gray-700">
        <span className="font-medium">{theatreName}</span>
        <span className="hidden sm:inline">|</span>
        <span>{date}</span>
        <span className="hidden sm:inline">|</span>
        <span>{time}</span>
      </div>
    </div>
  );
}

export default Header;

const MiniCoachCard = () => {
  return (
    <div className="bg-gray-100 rounded-xl p-5 shadow-sm text-center">
      <h2 className="font-bold text-lg mb-2">Gym Bro Mini</h2>
      <p className="text-sm text-gray-600 mb-4">
        Your personalized mini gym coach
      </p>
      <button className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg w-full transition">
        Take me there
      </button>
    </div>
  );
};

export default MiniCoachCard;

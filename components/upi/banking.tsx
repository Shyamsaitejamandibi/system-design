const banks = [
  "Axis Bank",
  "ICICI Bank",
  "HDFC Bank",
  "SBI",
  "Yes Bank",
  "Kotak Mahindra",
];

const radius = 200;
const angleStep = (2 * Math.PI) / banks.length;

export default function Banking() {
  return (
    <div className="flex-1 flex justify-center">
      <div className="relative w-[600px] h-[600px]">
        {/* NPCI at the center */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-16 border-2 border-gray-800 flex items-center justify-center rounded-xl shadow-lg z-20 bg-white">
          <span className="text-gray-800 font-bold text-lg">NPCI</span>
        </div>

        {/* Banks surrounding NPCI in a circular pattern */}
        {banks.map((bank, index) => {
          const angle = index * angleStep - Math.PI / 2; // Start from top
          const x = radius * Math.cos(angle);
          const y = radius * Math.sin(angle);

          return (
            <div
              key={bank}
              className="absolute"
              style={{
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="border-2 border-gray-800 px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition-transform bg-white">
                <span className="font-bold text-sm text-gray-800 whitespace-nowrap">
                  {bank}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

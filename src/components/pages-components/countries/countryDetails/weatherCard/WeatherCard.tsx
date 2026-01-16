import React from "react";
import { Thermometer, Wind, Droplets, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";

interface WeatherCardProps {
  city: {
    _id: string;
    name: string;
    nameAr: string;
    weather: {
      currentTemp: number;
      condition: string;
      humidity: number;
      windSpeed: number;
      lastUpdated: string;
    };
  };
}

const WeatherCard: React.FC<WeatherCardProps> = ({ city }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const getTemperatureColor = (temp: number) => {
    if (temp >= 30) return "from-red-400 to-orange-500";
    if (temp >= 20) return "from-yellow-400 to-orange-400";
    if (temp >= 10) return "from-green-400 to-blue-400";
    return "from-blue-400 to-purple-500";
  };

  return (
    <div className={`bg-gradient-to-br ${getTemperatureColor(city.weather.currentTemp)} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold">
          {currentLang === "en" ? city.name : city.nameAr}
        </h3>
        <Thermometer className="w-6 h-6" />
      </div>

      <div className="text-3xl font-bold mb-2">
        {city.weather.currentTemp}°C
      </div>
      
      <p className="text-white/90 mb-4 capitalize">
        {city.weather.condition}
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Wind className="w-4 h-4" />
          <span className="text-sm">{city.weather.windSpeed} km/h</span>
        </div>
        <div className="flex items-center gap-2">
          <Droplets className="w-4 h-4" />
          <span className="text-sm">{city.weather.humidity}%</span>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-white/75">
        <Clock className="w-3 h-3" />
        <span>
          {currentLang === "en" ? "Updated" : "محدث"}: {new Date(city.weather.lastUpdated).toLocaleTimeString()}
        </span>
      </div>
    </div>
  );
};

export default WeatherCard;
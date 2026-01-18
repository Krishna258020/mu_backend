export const getUserLocation = async () => {
  // If already saved, reuse
  const cached = localStorage.getItem("userLocation");
  if (cached) {
    return JSON.parse(cached);
  }

  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();

          const location = {
            city:
              data.address.city ||
              data.address.town ||
              data.address.village ||
              "Your area",
            state: data.address.state || "",
            country: data.address.country || "",
            lat: latitude,
            lng: longitude,
          };

          localStorage.setItem(
            "userLocation",
            JSON.stringify(location)
          );

          resolve(location);
        } catch (err) {
          reject(err);
        }
      },
      () => reject("Permission denied")
    );
  });
};

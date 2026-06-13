export default function HotelPage({ params }) {
  const { country, province, city, hotelname } = params;

  
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🏨 Hotel Details Page</h1>

      <div style={{ marginTop: "20px" }}>
        <p><b>Country:</b> {country}</p>
        <p><b>Province:</b> {province}</p>
        <p><b>City:</b> {city}</p>
        <p><b>Hotel Name:</b> {hotelname}</p>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <h2>📍 About This Hotel</h2>
      <p>
        This is a dynamic hotel page generated using Next.js App Router.
        You can fetch real API data here based on hotel name.
      </p>
    </div>
  );
}
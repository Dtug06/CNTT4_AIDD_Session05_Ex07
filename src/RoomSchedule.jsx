import {useEffect, useState} from 'react';
import {formatDate} from './formatDate.js';

async function getList(url, signal) {
  const response = await fetch(url, {signal});
  if (!response.ok) throw new Error('Không tải được lịch hoặc danh sách phòng.');
  return response.json();
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [roomId, setRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([
      getList('/api/rooms', controller.signal),
      getList('/api/bookings', controller.signal),
    ])
      .then(([roomList, bookingList]) => {
        if (controller.signal.aborted) return;
        setRooms(roomList);
        setBookings(bookingList);
        setRoomId(String(roomList[0]?.id ?? ''));
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  if (loading) return <p role="status" className="status-text">Đang tải lịch theo phòng...</p>;
  if (error) return <p role="alert" className="error-text">{error}</p>;
  if (rooms.length === 0) return <p className="empty-state">Chưa có phòng họp nào.</p>;

  // API chỉ trả các lịch chưa hủy.
  const roomBookings = bookings
    .filter((booking) => String(booking.roomId) === roomId)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section aria-label="Lịch theo phòng">
      <label>
        Phòng
        <select value={roomId} onChange={(event) => setRoomId(event.target.value)}>
          {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
        </select>
      </label>
      {roomBookings.length === 0 ? (
        <p role="status" className="empty-state">Phòng này chưa có lịch đặt.</p>
      ) : (
        <div className="booking-list">
          {roomBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-info">
                <h2 className="booking-title">{booking.title}</h2>
                <p className="booking-room">Người đặt: {booking.owner}</p>
                <p className="booking-time">
                  {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

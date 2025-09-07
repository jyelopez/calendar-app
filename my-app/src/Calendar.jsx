import './Calendar.css'

function Calendar({ month, year }) {
    // Calculate the weekday index of the first day (0=Monday, 6=Sunday)
    const firstDay = new Date(year, month, 1).getDay()
    const startIndex = (firstDay + 6) % 7

    // Days in current, previous, and next months
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const daysInPrevMonth = new Date(year, month, 0).getDate()

    // Previous month's days to show
    const prevMonthDays = Array.from(
        { length: startIndex },
        (_, i) => daysInPrevMonth - startIndex + i + 1
    )

    // Current month's days
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

    // Calculate how many days to show from next month to fill the grid (total 42 cells)
    const totalCells = 42
    const nextMonthDaysCount = totalCells - (prevMonthDays.length + days.length)
    const nextMonthDays = Array.from({ length: nextMonthDaysCount }, (_, i) => i + 1)

    return (
        <div className="days">
            {prevMonthDays.map((day, i) => (
                <div className="day prev-month" key={`prev-${i}`}>{day}</div>
            ))}
            {days.map((day, index) => (
                <div className='day' key={index}>{day}</div>
            ))}
            {nextMonthDays.map((day, i) => (
                <div className="day next-month" key={`next-${i}`}>{day}</div>
            ))}
        </div>
    )
}

export default Calendar
import isavailable from "./booking.js"
const booked=["11AM","12AM","9PM"]
test("check for a non booked slot should return true",()=>{
 expect(isavailable("10AM",booked)).toBe(true)
})

test("checking for a  booked slot should return false",()=>{
 expect(isavailable("11AM",booked)).toBe(false)
})
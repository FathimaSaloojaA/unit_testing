function isavailable(slot,bookedslots){
    return !bookedslots.includes(slot)
}

export default isavailable
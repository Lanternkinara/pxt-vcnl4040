//% color=#FF6600 icon="\uf2c2" block="VCNL4040"
namespace VCNL4040 {
    const VCNL4040_ADDR = 0x60

    /**
     * Initialize the VCNL4040 proximity sensor
     */
    //% block="initialize VCNL4040"
    export function init() {
        // Enable proximity sensing (write 0x0001 to register 0x03)
        pins.i2cWriteNumber(VCNL4040_ADDR, (0x03 << 16) | 0x0001, NumberFormat.Int32BE)
    }

    /**
     * Read proximity value (0-65535)
     */
    //% block="read VCNL4040 proximity"
    export function readProximity(): number {
        pins.i2cWriteNumber(VCNL4040_ADDR, 0x08, NumberFormat.UInt8BE)
        let highByte = pins.i2cReadNumber(VCNL4040_ADDR, NumberFormat.UInt8BE)
        let lowByte = pins.i2cReadNumber(VCNL4040_ADDR, NumberFormat.UInt8BE)
        return (highByte << 8) | lowByte
    }
}

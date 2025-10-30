export interface Student {
    no: number,
    name: string,
    rollNum: string,
    class: string,
    accommodationType: 'Hosteller' | 'Day Scholar',
    transport: 'Yes' | 'No',
    location: string,
    contact: string,
    rank: number,
    points: number
}

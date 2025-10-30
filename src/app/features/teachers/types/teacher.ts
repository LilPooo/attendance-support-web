export interface Teacher {
    basicInfo: {
        firstName: string;
        lastName: string;
        gender: string;
        dob: string;
        subject: string;
        experience: number;
    };
    contact: {
        phone: string;
        email: string;
        address: {
            street: string;
            city: string;
            district: string;
            pincode: string;
            state: string;
        };
    };
    account: {
        username: string;
        password: string;
    };
    additional: {
        employmentType: 'Full-time' | 'Part-time';
        transport: 'Yes' | 'No';
    };
}

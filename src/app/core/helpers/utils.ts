import { User } from "../models/auth.models";

/**
 * @returns registered user list
 */
function getAllUsers(): User[] {
    // array in session storage for registered users
    let users: User[] = JSON.parse(localStorage.getItem('users')!) || [
        {
            id: 1, username: 'test', email: 'postenp@coderthemes.com', password: 'test', firstName: 'Nik', lastName: 'Patel',
            avatar: 'assets/images/users/avatar-1.jpg', location: 'California, USA', title: 'User Experience Specialist'
        }
    ];
    return users;
}


/**
 * Returns the current user
 */
function loggedInUser(): User | null {
    let user: User | null = {};
    user = JSON.parse(localStorage.getItem('currentUser')!);
    return user;
}


export function extractHostname(url: string) {
    let hostname;
    // find & remove protocol (http, ftp, etc.) and get hostname

    if (url.indexOf('//') > -1) {
        hostname = url.split('/')[2];
    } else {
        hostname = url.split('/')[0];
    }

    // find & remove "?"
    hostname = hostname.split('?')[0];

    return hostname;
}

export { getAllUsers, loggedInUser }


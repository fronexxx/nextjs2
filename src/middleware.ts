import {NextRequest, NextResponse} from "next/server";

export const middleware = async (request: NextRequest) => {
    console.log('middleware');

    if (request.url.startsWith('/api/')){
        // some action
    }else if (request.url.startsWith('/auth')) {
        // another action
    }




    // const login = request.cookies.get('login');
    // const password = request.cookies.get('password');
    // const token = fetch('', {
    //         method: 'POST',
    //         headers: {
    //             'Accept': 'application/json',
    //             'Content-Type': 'application/json'
    //         },
    //         body: JSON.stringify({
    //             key1: login,
    //             key2: password
    //         })
    //     }).then(value => value.json());

    // const token = 'jsnvjnsvnow34kmf';
    // const response = NextResponse.next({
    //     headers: {
    //         Authorization: token
    //     }
    // });
    // return response;

    // return new NextResponse('isdhsdbcv', {headers: {'xxx': 'yyyy'}, url: 'http://localhost:8080'})
};

// export const config = {
//     matcher: '/auth'
// };

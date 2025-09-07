
function setCookie(response, name, payload, expires) {
    try {

        const cookieOptions = {
            expires: new Date(Date.now() + 1000 * 60 * 60 * 24), // 1 day
            httpOnly: true,
            secure: true, // required with sameSite: "none"
            path: "/",
            sameSite: "none"
        };

        response.cookie(name, payload, cookieOptions)
        return response

    } catch (error) {
        next(error)
    }
}

function getCookie(request, name) {
    try {
        const token = request.cookies[name];
        return token;
    } catch (error) {
        throw error
    }
}

function clearCookie(response) {
    try {
        response.clearCookie("accessToken");
        response.clearCookie("refreshToken");
        return response;
    } catch (error) {
        throw error;
    }
}

export default { setCookie, getCookie, clearCookie }


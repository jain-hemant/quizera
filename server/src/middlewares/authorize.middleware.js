function authorize(roles = []) {
    if (typeof roles === 'string') {
        roles = [roles];
    }

    return (request, response, next) => {
        if (!request.user) {
            return response.status(401).json({ message: "Unauthorized: User not authenticated" });
        }

        if (roles.length && !roles.includes(request.user.role)) {
            return response.status(403).json({ message: "Forbidden: You do not have access to this resource" });
        }

        next();
    };
}

export default authorize;
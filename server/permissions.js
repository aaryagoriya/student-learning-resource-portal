// Define the actions allowed for each user role
const ACCESS_MATRIX = {
    browse: ['Student', 'Tutor', 'Administrator'],
    search: ['Student', 'Tutor', 'Administrator'],
    view: ['Student', 'Tutor', 'Administrator'],
    add: ['Tutor', 'Administrator'],
    edit: ['Tutor', 'Administrator'],
    delete: ['Administrator']
};

// Check whether a user has permission to perform an action
export function canPerform(role, action) {
    if (!ACCESS_MATRIX[action]) {
        return false;
    }

    return ACCESS_MATRIX[action].includes(role);
}
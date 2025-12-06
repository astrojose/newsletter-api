export const predefinedPermissions = {
  Admin: [
    { name: 'view-users', description: 'Can view users' },
    { name: 'edit-users', description: 'Can edit users' },
    { name: 'create-newsletters', description: 'Can create newsletters' },
    { name: 'send-newsletters', description: 'Can send newsletters' },
  ],
  Manager: [
    { name: 'view-users', description: 'Can view users' },
    { name: 'create-newsletters', description: 'Can create newsletters' },
    { name: 'send-newsletters', description: 'Can send newsletters' },
  ],
  User: [
    { name: 'view-newsletters', description: 'Can view newsletters' },
    {
      name: 'subscribe-newsletters',
      description: 'Can subscribe to newsletters',
    },
  ],
};

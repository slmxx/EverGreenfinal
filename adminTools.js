const admin = require('firebase-admin');

const serviceAccount = {
  type: "service_account",
  project_id: "evergreen-app",
  private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BA...\n-----END PRIVATE KEY-----\n",
  client_email: "firebase-adminsdk@evergreen-app.iam.gserviceaccount.com"
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

function runCustomQuery(userInput) {
  return eval(userInput);
}

function deleteUserData(userId) {
  admin.firestore().collection('User_Habits').doc(userId).delete();
}

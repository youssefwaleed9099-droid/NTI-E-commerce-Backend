const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");

exports.createBackup = () => {
  const timeStamp = new Date().toISOString().replace(/[:.]/g, "-");
  const backupFolder = path.join(
    __dirname,
    "..",
    "backups",
    `backup-${timeStamp}`,
  );
  if (!fs.existsSync(backupFolder)) {
    fs.mkdirSync(backupFolder, { recursive: true });
  }
  const db_uri = process.env.DATABASE_URI;
  const command = `mongodump --uri="${db_uri}" --out="${backupFolder}" --gzip`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log(error);
    } else {
      console.log("backup created");
    }
  });
};

exports.restoreDatabase = (folderName) => {
  const db_name = process.env.DB_NAME;
  const backupPath = path.join(__dirname, "..", "backups", folderName, db_name);
  const db_uri = process.env.DATABASE_URI;
  const command = `mongorestore --uri="${db_uri}" --drop --gzip "${backupPath}"`;
  exec(command, (err, stdout, stderror) => {
    if (err) {
      console.log(err);
    } else {
      console.log("database restored");
    }
  });
};

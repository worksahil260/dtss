// every repository is exported from here, so services import from one place:
//   const { UserRepo, ContactEnquiryRepo } = require("../repositories");
module.exports = {
  SampleUserRepo: require("./sample-user-repo"),
  UserRepo: require("./user-repo"),
  RefreshTokenRepo: require("./refresh-token-repo"),
  ContactEnquiryRepo: require("./contact-enquiry-repo"),
  JobApplicationRepo: require("./job-application-repo"),
  FileRepo: require("./file-repo"),
  ReportDownloadRepo: require("./report-download-repo"),
};

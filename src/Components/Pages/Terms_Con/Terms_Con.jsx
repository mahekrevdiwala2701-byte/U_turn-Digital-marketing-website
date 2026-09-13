import React from "react";
import Navbar from "../../Navbar/Navbar";
import { motion } from "framer-motion";
import ScrollToTop from "../../ScrollToTop/ScrollToTop";
import Footer from "../../Footer/Footer";

const Terms_Con = () => {
  return (
    <div className="terms_section">
      <Navbar color="black" />
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", delay: 0.5 }}
        className="back_img_container"
      >
        <div className="back_img">
          <div className="hover_text">
            Terms & Condition
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/">Home</a>
                </li>
                <li class="breadcrumb-item active" aria-current="page">
                  Terms & Condition
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </motion.div>
      <div className="pt-5 pb-5">
        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", delay: "0.3" }}
          className="expertise-heading pb-4"
        >
          Terms & Condition
        </motion.h2>
        <hr className="mission_hr" />
        <div className="terms_text">
          <ul>
            <li>
              Client has to Sign Agreement with Company before Company starts
              Project Design and Development.
            </li>
            <hr />
            <li>
              Once Client Signed the Contract means Contracted Project will not
              set to On Hold in any Conditions from Company or Client Side.
            </li>
            <hr />
            <li>
              In Conracted Project Case If Client do not want Project in any
              condition he/she must pay Amount of Total Development till the
              Date of Cancellation.
            </li>
            <hr />
            <li>
              If Client signed more than One Projects with Company and will not
              Pay Any Amount regarding Services Provided by Company So Company
              has rights to interrupt Services of all the Projects of the same
              client till Completion of Pending Payment
            </li>
            <hr />
            <li>
              If Client require Full Source Code/Cpanel of Project he/she has to
              pay 45% of total Costing Amount to the Company.
            </li>
            <hr />
            <li>
              If Client taken Full Project Source Code handover from Company,
              than Company is not Responsible for any new Chnages.If Clients
              want any chnages of project so charge will be applicable as per
              requirement of Client.
            </li>
            <hr />
            <li>
              Server Hosting Price will change every year as per Dollar Price
            </li>
            <hr />
            <li>
              If any dispute arise between Company and Client than Case will
              handle only in Surat Juridiction.
            </li>
            <hr />
            <li>
              If Client has readymade Project and only want Server Hosting than
              Client is responsible for Project Design and Developement.
            </li>
            <hr />
            <li>
              In the Server space (Hosting) requirements Company will not
              responsible for any changes related to Design and Development.
            </li>
            <hr />
            <li>
              Company will take 48 hours of Time to resolve any issues related
              to Project.If Company require More time to resolve the Issue than
              Company will Inform Prior Information to the Client.
            </li>
            <hr />
            <li>
              If Client Signed Agreement with Company and will not give any AMC
              on time so Company will suspend Account after Prior Information
            </li>
            <hr />
            <li>
              If Client Signed Agreement with Company and will not give any AMC
              or Server Charges or any other service Charges on time so Company
              will not maintain any Backup of Project.
            </li>
            <hr />
            <li>
              Client must have to Visit website Regularly to Check Updation of
              Current Company Policies.
            </li>
          </ul>
        </div>
      </div>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Terms_Con;

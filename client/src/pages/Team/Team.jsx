import React from "react";
import Layout from "../../components/Layout/Layout";
import Card from "./Card";
import {
  Section,
  Title,
  CardTitle,
  CardSubtitle,
  CardContent,
  CardText,
  PhoneIcon,
  EnvelopeIcon,
} from "./StyledComponents";
import nirmal from "../../assets/images/team/nirmal.png";
import jasa from "../../assets/images/team/jasa.png";
import arindam from "../../assets/images/team/arindam.jpg";
import riya from "../../assets/images/team/riya.jpg";
import ankita from "../../assets/images/team/ankita.png";

const TeamMembers = () => {
  return (
    <Layout>
      <Section className="container-fluid">
        <Title>Our Team</Title>
        <div className="d-flex flex-wrap justify-content-around">
          <Card image={riya}>
            <div className="my-4">
              <CardTitle>Riya Debnath</CardTitle>
              <CardSubtitle>Manager</CardSubtitle>
            </div>
            <CardContent>
              <CardText>
                <strong>Employee Type:</strong> Full Time
              </CardText>
              <CardText>
                <PhoneIcon /> +91 7099481497
              </CardText>
              <CardText>
                <EnvelopeIcon /> Officesnapbox.official@gmail.com
              </CardText>
            </CardContent>
          </Card>
          <Card image={ankita}>
            <div className="my-4">
              <CardTitle>Ankita Choudhary</CardTitle>
              <CardSubtitle>Client Management</CardSubtitle>
            </div>
            <CardContent>
              <CardText>
                <strong>Employee Type:</strong> Full Time
              </CardText>
              <CardText>
                <PhoneIcon /> +91 7099481497
              </CardText>
              <CardText>
                <EnvelopeIcon /> Officesnapbox.official@gmail.com
              </CardText>
            </CardContent>
          </Card>
          <Card image={nirmal}>
            <div className="my-4">
              <CardTitle>Nirmal Dey</CardTitle>
              <CardSubtitle>Field Executive</CardSubtitle>
            </div>
            <CardContent>
              <CardText>
                <strong>Employee Type:</strong> Full Time
              </CardText>
              <CardText>
                <PhoneIcon /> +91 7099481497
              </CardText>
              <CardText>
                <EnvelopeIcon /> Officesnapbox.official@gmail.com
              </CardText>
            </CardContent>
          </Card>
          <Card image={jasa}>
            <div className="my-4">
              <CardTitle>Jashabanta Das</CardTitle>
              <CardSubtitle>Field Executive</CardSubtitle>
            </div>
            <CardContent>
              <CardText>
                <strong>Employee Type:</strong> Full Time
              </CardText>
              <CardText>
                <PhoneIcon /> +91 7099481497
              </CardText>
              <CardText>
                <EnvelopeIcon /> Officesnapbox.official@gmail.com
              </CardText>
            </CardContent>
          </Card>
        </div>
      </Section>
    </Layout>
  );
};

export default TeamMembers;

"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function CentaurContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Centaur"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/centaur.png"}
              alt={"A centaur with the upper body of a humanoid and the lower body of a horse."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Centaur",
                text: [
                  "Centaurs have the upper body of a humanoid joined to the body and legs of a horse. Their four-legged lower half gives them speed and endurance across open ground, while their humanoid torso, arms, and hands allow them to use tools, carry equipment, and make crafted objects. Their size and proportions distinguish them from both ordinary horses and two-legged humanoids.",
                  "Centaur peoples are associated with open country and natural landscapes, and many communities organise around herds or extended kinship groups. Some live as travelling herds, while others maintain more settled communities. Their origins and customs vary between traditions, but their shared equine and humanoid anatomy is a defining feature.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Anatomy and Movement",
                level: 2,
                text: [
                  "A centaur's lower body has the powerful muscles, four legs, and hooves of a horse. Its upper body is humanoid, with a head, arms, and hands capable of the same fine manipulation used by other humanoids. The joined body is not simply a rider and mount: the two halves form one person, with a single balance, centre of movement, and physical needs.",
                  "Their proportions affect clothing, armour, furniture, and architecture. Ordinary chairs and narrow stairs may be unsuitable, while broad entrances and open paths provide room to move. Their endurance and speed are most useful on terrain that can support a large four-legged body; dense obstacles, steep slopes, and confined passages can be more difficult to cross than open ground.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Culture and Traditions",
                level: 2,
                text: [
                  "Herds are a recurring form of centaur community. Kinship and shared territory can determine how a herd organises its members, while movement between grazing areas and sources of water can shape seasonal patterns. Other centaurs live in settled communities, and their traditions reflect the environments in which they have developed.",
                  "Centaurs are found in traditions that connect them with the natural world and with fey ancestry. Their relationships with neighbouring peoples range from cooperation and exchange to competition over territory. No single occupation, political arrangement, or belief defines all centaur communities; their shared identity rests on their distinctive body, herd traditions, and varied histories.",
                ],
              }}
            />
          </Col>
        </Row>
        <Button href="/species">
          <span>
            See All Species <DoubleRightOutlined />
          </span>
        </Button>
      </Card>
    </section>
  );
}

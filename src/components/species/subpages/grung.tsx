"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function GrungContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Grung"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/grung.png"}
              alt={"A brightly coloured frog-like humanoid with smooth skin."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Grung",
                text: [
                  "Grung are small amphibious humanoids with the appearance of brightly coloured frogs. Their bodies are covered in moist skin, their fingers and toes are adapted for gripping, and their powerful legs support leaping and climbing. Their natural habitat is warm and humid, particularly forested environments with abundant water.",
                  "Grung skin secretes a toxin that can be dangerous to other creatures. The properties of the toxin vary with the grung's coloration, and their vivid colours are an important part of their physical identity. Their bodies are well suited to movement through trees, vegetation, and wet environments.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Physiology and Environment",
                level: 2,
                text: [
                  "Grung communities are strongly stratified by colour. Different colours are associated with distinct social roles and ranks, and this hierarchy affects the organisation of their settlements. The colour of a grung is therefore more than a matter of appearance; it is tied to its place within the established social order.",
                  "Their amphibious nature connects them to both land and water. Grung reproduce by laying eggs in water, and their early development takes place in an aquatic environment. Their settlements require suitable sources of moisture and conditions that support their life cycle, while their ability to climb and leap allows them to use elevated parts of their habitat.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and Caste",
                level: 2,
                text: [
                  "Grung societies are organised around rigid castes and formal authority. The colour hierarchy determines status and expected duties, and different communities may include specialised roles within this structure. Their culture is strongly shaped by their physical biology, the toxins they produce, and the demands of their warm, wet habitats.",
                  "Their settlements are commonly associated with tropical forests and water-rich environments. Their use of vertical terrain, their amphibious life cycle, and their naturally toxic skin distinguish them from other small humanoid peoples. The exact customs of a grung community are shaped by its caste structure and local environment.",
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

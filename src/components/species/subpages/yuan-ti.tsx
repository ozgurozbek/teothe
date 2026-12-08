"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function YuantiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Yuan-ti"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/yuan-ti.png"}
              alt={"A serpent-like humanoid with scales, slit pupils, and serpentine features."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Yuan-ti",
                text: [
                  "Yuan-ti are serpent-associated humanoids whose bodies display varying degrees of reptilian and serpentine traits. Their appearance ranges from largely humanoid forms with subtle signs of serpentine ancestry to bodies dominated by scales, tails, and other snake-like anatomy. Their eyes, skin, tongues, and other features may resemble those of snakes.",
                  "Yuan-ti origin traditions commonly describe humans transformed through ancient rituals and magical practices into serpent-like beings. Their history is associated with deliberate alteration, secret knowledge, and the formation of societies distinct from ordinary human communities. The details of these origins and traditions vary between groups.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Forms and Physiology",
                level: 2,
                text: [
                  "Yuan-ti appear in several broad physical forms. Some retain a mostly humanoid appearance with subtle serpentine features, while others possess more pronounced snake-like traits, including scaled bodies, tails, or serpentine heads. The distinctions between physical forms can be significant within yuan-ti societies.",
                  "Their physiology can include scales, fangs, slit pupils, forked tongues, flexible bodies, and venomous bites. The degree of serpentine anatomy varies, producing individuals whose appearance ranges from nearly human to unmistakably snake-like. Their unusual forms are a defining part of their identity.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Society and History",
                level: 2,
                text: [
                  "Yuan-ti societies are often hierarchical and secretive, with institutions built around the preservation of ancient knowledge and ritual practices. Priestly and other ritual authorities can hold significant influence, and distinctions between physical forms may affect status within a community. Their settlements can include concealed or fortified centres and ceremonial spaces.",
                  "Yuan-ti history includes traditions of transformation, ritual magic, and the pursuit of power through serpent-associated practices. Their political and religious structures differ between communities, and no single authority or custom defines every group. Their serpentine ancestry, varied physical forms, and secretive social traditions are recurring features of yuan-ti lore.",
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

"use client";

import GetCrumbs from "@/components/NavigationCrumb";
import SimpleContent from "@/components/SimpleCon";
import { Card, Button, Row, Col, Image } from "antd";
import { DoubleRightOutlined } from "@ant-design/icons";

export default function DimernestiContent() {
  return (
    <section>
      <GetCrumbs path={"Teothe,Species,Dimernesti"} />
      <Card variant="outlined" className="w-full">
        <Row justify="space-between">
          <Col xs={24} sm={24} md={12} lg={6} xl={6} xxl={6} className="pr-4">
            <Image
              src={"/Species/dimernesti.png"}
              alt={"A shallow-water sea elf with pale blue skin and silver hair."}
              rootClassName="w-full"
            />
          </Col>
          <Col xs={24} sm={24} md={12} lg={18} xl={18} xxl={18} className="p-4 h-[60vh] overflow-y-scroll no-scrollbar">
            <SimpleContent
              contentProps={{
                title: "The Dimernesti",
                text: [
                  "Dimernesti are aquatic elves whose bodies are adapted to life in coastal and relatively shallow waters. They retain the general form and features of elves while possessing gills and other physical traits that allow them to live beneath the surface. Their traditions and environment distinguish them from surface-dwelling elves and from aquatic peoples with non-elven anatomy.",
                  "Dimernesti can assume the form of a sea otter. This natural transformation provides a different way to move through water and is a defining aspect of their heritage. Their elf and otter forms belong to the same individual, and the ability is part of their nature rather than the result of a curse.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "Appearance and Adaptation",
                level: 2,
                text: [
                  "Their aquatic anatomy includes gills and adaptations for swimming. Dimernesti can move between underwater environments and the surface, and their animal form is suited to movement through coastal waters. Their physical characteristics are shaped by an environment of reefs, shoals, shallows, and changing tides.",
                  "Their communities are associated with coastal waters and underwater settlements. Knowledge of tides, reefs, channels, and safe passages has practical importance, as does an understanding of marine resources. Their sea-otter form distinguishes them from other elven peoples and provides a natural means of travelling through their aquatic home.",
                ],
              }}
            />
            <SimpleContent
              contentProps={{
                title: "History and Society",
                level: 2,
                text: [
                  "Dimernesti society is closely tied to coastal environments. Their communities make use of the food, shelter, and materials available in shallow seas, and their routes are shaped by currents, reefs, and the changing coastline. The presence of nearby land can create more frequent opportunities for contact with surface peoples than are available to deep-water communities.",
                  "Their elven heritage connects them with other elves, while their gills, aquatic life, and ability to assume an otter form distinguish them as a separate people. Their local histories and customs vary, and there is no single form of leadership or settlement shared by every Dimernesti community.",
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

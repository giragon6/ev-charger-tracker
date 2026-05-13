"use client"; 
/* The above directive tells Next.js to render this component
   on the client side instead of the server side. 
   Client components can use React hooks like useState 
   and useEffect, while server components cannot.
*/

import { useEffect, useState } from "react";
import { ObjectId } from "mongodb";
import { Charger, ChargerPort } from "@/app/lib/types";

interface ChargerProps {
  charger: Charger;
  ports: ChargerPort[];
}

const ChargerElement = (props: ChargerProps) => (
  <tr className="border-b">
    <td className="p-4 align-middle">
      Charger {props.charger.id} ({props.charger.isInService ? "in service" : "out of service"})
    </td>
    <td className="p-4 align-middle">
      <ul>
        {props.ports.map((port) => {
          return <li>Port {port.id}: {port.status} {port.user && "(in use by "+port.user.name+")"} </li>
        })}
      </ul>
    </td>
  </tr>
);

interface ChargerListProps {
  chargerEndpoint: string;
  portEndpoint: string;
  title: string;
}

export default function ChargerList({ chargerEndpoint, portEndpoint, title }: ChargerListProps) {
  const [chargers, setChargers] = useState<Charger[]>([]);
  const [ports, setPorts] = useState<ChargerPort[]>([]);
  const [loading, setLoading] = useState(true);

  async function getChargers() {
    setLoading(true);
    try {
      const response = await fetch(chargerEndpoint);
      if (!response.ok) {
        const message = `An error occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const chargers = await response.json();
      setChargers(chargers);
    } catch (error) {
      console.error("Error fetching chargers:", error);
    } finally {
      setLoading(false);
    }
  }

  async function getPorts() {
    setLoading(true);
    try {
      const response = await fetch(portEndpoint);
      if (!response.ok) {
        const message = `An error occurred: ${response.statusText}`;
        console.error(message);
        return;
      }
      const ports = await response.json();
      setPorts(ports);
    } catch (error) {
      console.error("Error fetching ports:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getChargers();
  }, [chargerEndpoint]);

  useEffect(() => {
    getPorts();
  }, [portEndpoint]);

  function chargerList() {
    return chargers.map((charger) => {
      const chargerPorts = ports.filter(p => p.chargerId == charger.id);
      return <ChargerElement charger={charger} ports={chargerPorts} key={charger.id.toString()} />;
    });
  }

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <>
      <h3 className="text-lg font-semibold p-4">{title}</h3>
      <div className="border rounded-lg overflow-hidden">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b">
                <th className="h-12 px-4 text-left align-middle font-medium">
                  Charger
                </th>
                <th className="h-12 px-4 text-left align-middle font-medium">
                  Ports
                </th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {chargerList()}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}


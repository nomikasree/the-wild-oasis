import { Link } from "react-router-dom";
import styled from "styled-components";

import Button from "../../ui/Button";
import Heading from "../../ui/Heading";
import Row from "../../ui/Row";
import Spinner from "../../ui/Spinner";
import TodayItem from "../dashboard/TodayItem";
import { useActivityTodayStays } from "./useTodayActivity";

// Add box style here
const box = `
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
`;

const StyledToday = styled.div`
  ${box}
  padding: 3.2rem;
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  grid-column: 1 / span 2;
  padding-top: 2.4rem;
`;

const TodayList = styled.ul`
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 0;
  }
  scrollbar-width: none;
`;

const NoActivity = styled.p`
  text-align: center;
  font-size: 1.8rem;
  font-weight: 500;
  margin-top: 0.8rem;
`;

function Today() {
  // const { isLoading, stays } = useActivityTodayStays();
  const { stays, isLoading } = useActivityTodayStays();
  console.log(stays, "2222222");

  return (
    <StyledToday>
      <Row type="horizontal">
        <Heading type="h2">Today</Heading>
      </Row>

      {!isLoading ? (
        stays?.length > 0 ? (
          <TodayList>
            {stays.map((stay) => (
              <TodayItem key={stay.id} stay={stay} />
            ))}
          </TodayList>
        ) : (
          <NoActivity>No activity today...</NoActivity>
        )
      ) : (
        <Spinner />
      )}
    </StyledToday>
  );
}

export default Today;

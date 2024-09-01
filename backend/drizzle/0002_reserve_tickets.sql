CREATE OR REPLACE PROCEDURE reserve_tickets(
    option_id int,
    quantity int,
    user_id int,
    checkout_session_id text
)
LANGUAGE plpgsql
AS $$
DECLARE
    ticket_num int;
    ticket_total_quantity int;
BEGIN
    PERFORM pg_advisory_xact_lock(1, option_id);

    SELECT total_quantity INTO ticket_total_quantity
    FROM ticket_option
    WHERE ticket_option.id = option_id;

    SELECT count(*) INTO ticket_num
    FROM ticket
    WHERE ticket.ticket_option_id = option_id;

    IF ticket_num + quantity >= ticket_total_quantity THEN
        RAISE EXCEPTION 'not enought tickets available';
    END IF;

    FOR i IN 1..quantity LOOP
        INSERT INTO ticket (user_id, ticket_option_id, state, checkout_session_id)
        VAlUES (user_id, option_id, 'pending', checkout_session_id);
    END LOOP;
END;
$$;

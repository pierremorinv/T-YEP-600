CREATE OR REPLACE PROCEDURE reserve_tickets(
    ticket_option_id int,
    quantity int,
    user_id int,
    payment_link_id int
)
LANGUAGE plpgsql
AS $$
DECLARE
    ticket_num int;
    ticket_option_stock int;
BEGIN
    SELECT pg_advisory_xact_lock(1, ticket_option_id);

    SELECT stock INTO ticket_option_stock
    FROM ticket_option
    WHERE ticket_option.id = ticket_option_id;

    SELECT count(*) INTO ticket_num
    FROM ticket
    WHERE ticket.ticket_option_id = ticket_option_id;

    IF ticket_num + quantity >= ticket_option_stock THEN
        RAISE EXCEPTION 'not enought tickets available';
    END IF;

    FOR i IN 1..quantity LOOP
        INSERT INTO ticket (user_id, ticket_option_id, state, payment_link_id)
        VAlUES (user_id, ticket_option_id, 'pending', payment_link_id);
    END LOOP;
END;
$$;
